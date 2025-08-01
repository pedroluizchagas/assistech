import { PostAuthenticationTriggerHandler } from 'aws-lambda';

export const handler: PostAuthenticationTriggerHandler = async (event) => {
  console.log('Post-authentication trigger:', JSON.stringify(event, null, 2));

  // Log successful authentication
  const userAttributes = event.request.userAttributes;
  const email = userAttributes.email;
  const tenantId = userAttributes['custom:tenantId'] || 'default';

  console.log(`User ${email} authenticated for tenant ${tenantId}`);

  // Could add additional logic here:
  // - Update last login time
  // - Send welcome email
  // - Track login metrics
  // - Check billing status

  return event;
}; 