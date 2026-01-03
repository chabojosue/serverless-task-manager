const { DynamoDBClient } = require('@aws-sdk/client-dynamodb');
const { DynamoDBDocumentClient, DeleteCommand } = require('@aws-sdk/lib-dynamodb');

const client = new DynamoDBClient({ region: 'us-east-1' });
const dynamoDB = DynamoDBDocumentClient.from(client);

exports.handler = async (event) => {
    console.log('Event:', JSON.stringify(event, null, 2));
    
    try {
        // Parse the request
        const taskId = event.pathParameters.taskId;
        
        // Get user ID from Cognito token
        const userId = event.requestContext.authorizer.claims.sub;
        
        // Delete from DynamoDB
        await dynamoDB.send(new DeleteCommand({
            TableName: 'TasksTable',
            Key: {
                userId: userId,
                taskId: taskId
            }
        }));
        
        return {
            statusCode: 200,
            headers: {
                'Access-Control-Allow-Origin': '*',
                'Access-Control-Allow-Headers': '*',
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                message: 'Task deleted successfully'
            })
        };
        
    } catch (error) {
        console.error('Error:', error);
        return {
            statusCode: 500,
            headers: {
                'Access-Control-Allow-Origin': '*',
                'Access-Control-Allow-Headers': '*',
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                message: 'Failed to delete task',
                error: error.message
            })
        };
    }
};