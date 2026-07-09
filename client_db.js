// SmartCare Database Actions using Supabase SDK
// Interacts directly with the Supabase database.

// Generate a random ID matching the required formats: APP-XXXXXXXX or APT-XXXXXXXX
function generateUniqueId(prefix) {
  const chars = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  let rand = '';
  for (let i = 0; i < 8; i++) {
    rand += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return `${prefix}-${rand}`;
}

async function saveApplication(appData) {
  const appId = generateUniqueId('APP');
  const now = new Date().toISOString();
  
  const { data, error } = await supabaseClient
    .from('applications')
    .insert({
      id: appId,
      name: appData.name,
      phone: appData.phone,
      service: appData.service || 'General Health Checkup',
      notes: appData.notes || '',
      status: 'Pending',
      date: now
    })
    .select();

  if (error) {
    console.error('Supabase application saving error:', error);
    throw new Error(error.message || 'Failed to save application');
  }
  return appId;
}

async function getApplicationsByPhone(phone) {
  const { data, error } = await supabaseClient
    .from('applications')
    .select('*')
    .eq('phone', phone)
    .order('date', { ascending: false });

  if (error) {
    console.error('Supabase getApplications error:', error);
    throw new Error(error.message || 'Error fetching applications');
  }
  return Array.isArray(data) ? data : [];
}

async function getAppointmentsByPhone(phone) {
  const { data, error } = await supabaseClient
    .from('appointments')
    .select('*')
    .eq('phone', phone)
    .order('bookedAt', { ascending: false });

  if (error) {
    console.error('Supabase getAppointments error:', error);
    throw new Error(error.message || 'Error fetching appointments');
  }
  return Array.isArray(data) ? data : [];
}

async function saveAppointment(apptData) {
  const apptId = generateUniqueId('APT');
  const now = new Date().toISOString();

  const { data, error } = await supabaseClient
    .from('appointments')
    .insert({
      id: apptId,
      name: apptData.name,
      phone: apptData.phone,
      email: apptData.email || '',
      date: apptData.date,
      doctor: apptData.doctor,
      reason: apptData.reason || '',
      status: 'Pending',
      bookedAt: now
    })
    .select();

  if (error) {
    console.error('Supabase appointment saving error:', error);
    throw new Error(error.message || 'Failed to book appointment');
  }
  return apptId;
}

async function initClientDB() {
  return Promise.resolve(true);
}
