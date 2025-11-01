# AWS Setup Guide

## Prerequisites


1. AWS Account with appropriate permissions

2. AWS CLI configured

3. Node.js 18+ installed

## Step 1: Install Dependencies

```

npm install

```

## Step 2: Configure AWS Credentials

### Option A: Environment Variables

```

cp .env.example .env

# Edit .env with your AWS credentials

```

### Option B: AWS CLI

```

aws configure

```

## Step 3: Create AWS Resources

### S3 Bucket

```

aws s3 mb s3://amazonq-ide-storage --region us-east-1

```

### DynamoDB Table

```

aws dynamodb create-table \
  --table-name amazonq-ide-data \
  --attribute-definitions AttributeName=id,AttributeType=S \
  --key-schema AttributeName=id,KeyType=HASH \
  --billing-mode PAY_PER_REQUEST \
  --region us-east-1

```

### SNS Topic

```

aws sns create-topic --name amazonq-alerts --region us-east-1

```

### CloudWatch Log Group

```

aws logs create-log-group --log-group-name /amazonq-ide/application --region us-east-1

```

## Step 4: IAM Permissions

Create IAM policy with these permissions:

```

{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": [
        "s3:*",
        "dynamodb:*",
        "lambda:InvokeFunction",
        "lambda:ListFunctions",
        "lambda:GetFunction",
        "lambda:UpdateFunctionCode",
        "bedrock:InvokeModel",
        "cloudwatch:PutMetricData",
        "logs:CreateLogStream",
        "logs:PutLogEvents",
        "sns:Publish"
      ],
      "Resource": "*"
    }
  ]
}

```

## Step 5: Enable Bedrock


1. Go to AWS Console > Bedrock

2. Request access to Claude 3 Sonnet

3. Wait for approval (usually instant)

## Step 6: Start Server

```

node server/basic-server.js

```

## Test Endpoints

### S3

```

curl -X POST http://localhost:3000/api/aws/s3/upload \
  -H "Content-Type: application/json" \
  -d '{"key":"test.txt","content":"Hello World"}'

```

### Bedrock AI

```

curl -X POST http://localhost:3000/api/aws/bedrock/generate \
  -H "Content-Type: application/json" \
  -d '{"prompt":"Write a hello world function in Python"}'

```

### Lambda

```

curl http://localhost:3000/api/aws/lambda/list

```

## Troubleshooting

**Error: Access Denied**

- Check IAM permissions

- Verify AWS credentials

**Error: Region not supported**

- Bedrock is available in: us-east-1, us-west-2, eu-west-1

**Error: Model not found**

- Request Bedrock model access in AWS Console

## Cost Estimates


- S3: $0.023/GB/month

- DynamoDB: Pay per request (~$0.25/million)

- Bedrock: ~$0.003/1K input tokens, ~$0.015/1K output tokens

- CloudWatch: Free tier covers basic usage

- Lambda: Free tier covers 1M requests/month

## Security Best Practices


1. Use IAM roles instead of access keys in production

2. Enable S3 bucket encryption

3. Use VPC endpoints for private access

4. Enable CloudTrail for audit logging

5. Rotate credentials regularly
