import { supabase } from './supabaseClient';

const busSaveQueues = new Map();

async function invokeBusTelemetry(body, accessToken) {
  if (!supabase) {
    throw new Error('Supabase is not configured. Configure the Supabase project before signing in.');
  }

  const { data, error } = await supabase.functions.invoke('bus-telemetry', {
    body,
    headers: accessToken ? { Authorization: `Bearer ${accessToken}` } : undefined
  });

  if (error) {
    const response = error.context;
    if (response instanceof Response) {
      if ([404, 500, 502, 503].includes(response.status)) {
        throw new Error(
          'The secure sign-in service is not deployed or is not configured. Please contact the portal administrator.'
        );
      }
      try {
        const details = await response.json();
        if (details.error) throw new Error(details.error);
      } catch (responseError) {
        if (responseError instanceof Error && responseError.message !== error.message) {
          throw responseError;
        }
      }
    }
    if (!(response instanceof Response)) {
      throw new Error(
        'Could not reach the bus-telemetry Edge Function. Netlify does not deploy Supabase functions: deploy bus-telemetry to the same Supabase project configured in Netlify (VITE_SUPABASE_URL), then try signing in again.'
      );
    }
    throw new Error(error.message);
  }

  return data;
}

export async function loginBusSync(phone, pin) {
  return invokeBusTelemetry({ action: 'login', phone, pin });
}

export async function readBusTelemetry(accessToken) {
  const result = await invokeBusTelemetry({ action: 'read' }, accessToken);
  return result.data;
}

export async function saveBusTelemetry(accessToken, busNumber, changes) {
  const key = Number(busNumber);
  const previousSave = busSaveQueues.get(key) || Promise.resolve();
  const currentSave = previousSave
    .catch(() => undefined)
    .then(() => invokeBusTelemetry(
      { action: 'upsert', bus_number: key, changes },
      accessToken
    ));
  busSaveQueues.set(key, currentSave);
  return currentSave;
}

export async function resetAllBusTelemetry(accessToken) {
  try {
    const result = await invokeBusTelemetry({ action: 'reset_all' }, accessToken);
    if (!result?.ok || result.reset_count !== 27) {
      throw new Error('Supabase did not confirm reset of all 27 buses.');
    }
    return result;
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    if (/unsupported.*action|between 1 and 10/i.test(message)) {
      throw new Error(
        'The Supabase bus-telemetry function is outdated. Deploy the current bus-telemetry function for the 27-bus fleet, then retry Reset All Data.'
      );
    }
    throw error;
  }
}

export async function logoutBusSync(accessToken) {
  return invokeBusTelemetry({ action: 'logout' }, accessToken);
}
