import { StackContext, Cognito, use } from 'sst/constructs'
import { DataStack } from './DataStack'

export function AuthStack({ stack }: StackContext) {
  const { database } = use(DataStack)

  // Cognito User Pool
  const auth = new Cognito(stack, 'Auth', {
    login: ['email'],
    triggers: {
      preAuthentication: {
        function: {
          handler: 'apps/auth/functions/pre-auth.handler',
          environment: {
            DATABASE_URL: database.url,
          },
        },
      },
      postAuthentication: {
        function: {
          handler: 'apps/auth/functions/post-auth.handler',
          environment: {
            DATABASE_URL: database.url,
          },
        },
      },
    },
  })

  // App Client
  const client = auth.addClient('web', {
    oAuth: {
      callbackUrls: ['http://localhost:3000', 'https://your-domain.com'],
      logoutUrls: ['http://localhost:3000', 'https://your-domain.com'],
    },
  })

  // IAM Roles for different user groups - Principle of Least Privilege
  const ownerRole = auth.addRole('Owner', {
    permissions: [
      {
        actions: [
          's3:GetObject',
          's3:PutObject',
          's3:DeleteObject',
          'dynamodb:GetItem',
          'dynamodb:PutItem',
          'dynamodb:UpdateItem',
          'dynamodb:DeleteItem',
          'dynamodb:Query',
          'dynamodb:Scan',
          'ses:SendEmail',
          'ses:SendRawEmail',
          'cognito-idp:AdminGetUser',
          'cognito-idp:AdminUpdateUserAttributes',
        ],
        resources: [
          'arn:aws:s3:::assistencia-tecnica-*/*',
          'arn:aws:dynamodb:*:*:table/assistencia-tecnica-*',
          'arn:aws:ses:*:*:identity/*',
          'arn:aws:cognito-idp:*:*:userpool/*',
        ],
      },
    ],
  })

  const managerRole = auth.addRole('Manager', {
    permissions: [
      {
        actions: [
          's3:GetObject',
          's3:PutObject',
          'dynamodb:GetItem',
          'dynamodb:PutItem',
          'dynamodb:UpdateItem',
          'dynamodb:Query',
          'dynamodb:Scan',
          'ses:SendEmail',
        ],
        resources: [
          'arn:aws:s3:::assistencia-tecnica-*/*',
          'arn:aws:dynamodb:*:*:table/assistencia-tecnica-*',
          'arn:aws:ses:*:*:identity/*',
        ],
      },
    ],
  })

  const techRole = auth.addRole('Tech', {
    permissions: [
      {
        actions: [
          's3:GetObject',
          'dynamodb:GetItem',
          'dynamodb:Query',
          'dynamodb:Scan',
          'dynamodb:UpdateItem',
        ],
        resources: [
          'arn:aws:s3:::assistencia-tecnica-*/*',
          'arn:aws:dynamodb:*:*:table/assistencia-tecnica-*',
        ],
      },
    ],
  })

  stack.addOutputs({
    UserPoolId: auth.userPoolId,
    UserPoolClientId: client.userPoolClientId,
    IdentityPoolId: auth.cognitoIdentityPoolId,
  })

  return { auth, client }
}
