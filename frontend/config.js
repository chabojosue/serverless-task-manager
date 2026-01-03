// AWS Configuration
const awsConfig = {
    region: 'us-east-1',
    
    // Cognito Configuration
    userPoolId: 'us-east-1_rGiEQz8l9',        // Example: us-east-1_abc123XYZ
    userPoolClientId: 'gkeo95peud1lvguokeli4pole', // Example: 1a2b3c4d5e6f7g8h9i0j
    identityPoolId: 'us-east-1:f20f14e7-b775-4491-8390-42f68ffe97f4', // Example: us-east-1:xxxx-xxxx-xxxx
    
    // API Configuration (we'll add this later)
    apiEndpoint: 'https://x3j90m65g9.execute-api.us-east-1.amazonaws.com/prod' // Will add when we create API Gateway
};