# Task Manager Architecture

## Current Phase: Frontend Hosting
```
User → CloudFront (CDN) → S3 Bucket (Static Website)
```

## Complete Architecture (What we're building):
```
┌─────────────────────────────────────────────────────────────┐
│                        Internet Users                        │
└──────────────────────────┬──────────────────────────────────┘
                           │
                           ▼
                  ┌────────────────┐
                  │   CloudFront   │  (Content Delivery)
                  │      (CDN)     │
                  └────────┬───────┘
                           │
                           ▼
                    ┌──────────┐
                    │    S3    │  (Static Website: HTML/CSS/JS)
                    └──────────┘
                           │
                           ▼
                  ┌────────────────┐
                  │  API Gateway   │  (REST API)
                  └────────┬───────┘
                           │
                           ▼
                    ┌──────────┐
                    │  Lambda  │  (Backend Logic)
                    └─────┬────┘
                          │
            ┌─────────────┼─────────────┐
            ▼             ▼             ▼
      ┌─────────┐   ┌─────────┐   ┌─────────┐
      │Cognito  │   │DynamoDB │   │CloudWatch│
      │(Auth)   │   │(Database)   │(Logs)    │
      └─────────┘   └─────────┘   └─────────┘
```

## Services We'll Use:
- **S3**: Hosts our HTML/CSS/JavaScript files
- **CloudFront**: Makes website load faster worldwide
- **API Gateway**: Creates REST API endpoints
- **Lambda**: Runs our backend code
- **DynamoDB**: Stores tasks in database
- **Cognito**: Handles user login/signup
- **CloudWatch**: Monitors everything
- **IAM**: Controls permissions