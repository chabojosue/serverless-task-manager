const { DynamoDBClient } = require('@aws-sdk/client-dynamodb');
const { DynamoDBDocumentClient, PutCommand } = require('@aws-sdk/lib-dynamodb');

const client = new DynamoDBClient({ region: 'us-east-1' });
const dynamoDB = DynamoDBDocumentClient.from(client);

exports.handler = async (event) => {
    console.log('Event:', JSON.stringify(event, null, 2));
    
    try {
        // Parse the request body
        const body = JSON.parse(event.body);
        const taskText = body.taskText;
        
        // Get user ID from Cognito token
        const userId = event.requestContext.authorizer.claims.sub;
        
        // Generate unique task ID
        const taskId = Date.now().toString() + Math.random().toString(36).substring(7);
        
        // Create task item
        const task = {
            userId: userId,
            taskId: taskId,
            taskText: taskText,
            createdAt: new Date().toISOString(),
            completed: false
        };
        
        // Save to DynamoDB
        await dynamoDB.send(new PutCommand({
            TableName: 'TasksTable',
            Item: task
        }));
        
        return {
            statusCode: 200,
            headers: {
                'Access-Control-Allow-Origin': '*',
                'Access-Control-Allow-Headers': '*',
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                message: 'Task created successfully',
                task: task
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
                message: 'Failed to create task',
                error: error.message
            })
        };
    }
};