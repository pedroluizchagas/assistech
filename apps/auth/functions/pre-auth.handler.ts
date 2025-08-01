import { PreAuthenticationTriggerHandler } from 'aws-lambda';

export const handler: PreAuthenticationTriggerHandler = async (event) => {
  console.log('Pre-authentication trigger:', JSON.stringify(event, null, 2));

  // Validate user is not blocked
  const userAttributes = event.request.userAttributes;
  const email = userAttributes.email;

  // Check if user is blocked (simplified logic)
  if (email && email.includes('blocked')) {
    throw new Error('User is blocked');
  }

  // Add custom claims if needed
  event.response.claimsOverrideDetails = {
    claimsToAddOrOverride: {
      'custom:tenantId': userAttributes['custom:tenantId'] || 'default',
    },
    claimsToSuppress: [],
  };

  return event;
}; 