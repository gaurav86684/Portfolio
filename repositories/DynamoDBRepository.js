const { DynamoDBDocumentClient, GetCommand, PutCommand, ScanCommand } = require("@aws-sdk/lib-dynamodb");
const { QueryCommand, DynamoDBClient } = require("@aws-sdk/client-dynamodb");

class DynamoDBRepository {
  /**
   * @param {Object} dependencies
   * @param {DynamoDBClient} dependencies.dynamodbClient
   */
  constructor({ dynamodbClient }) {
    /** @type {DynamoDBDocumentClient} */
    this.docClient = DynamoDBDocumentClient.from(dynamodbClient);
  }

  async getItem(config, id) {
    const data = config.primaryKey;
    const params = {
      TableName: config.tableName,
      Key: {
        [config.primaryKey]: id,
      },
    };

    const result = await this.docClient.send(new GetCommand(params));
    console.log("result", result);
    return result.Item;
  }

  async putItem(config, item) {
    const params = {
      TableName: config.tableName,
      Item: item,
      ...(config.conditionalExpression && {
        ConditionalExpression: config.conditionalExpression,
      }),
    };
    console.log("params", params);
    const result = await this.docClient.send(new PutCommand(params));
    console.log("result", result);
    return result;
  }

  async query(config, item) {
    const params = {
      TableName: config.tableName,
      KeyConditionExpression: config.keyConditionExpression,
      ExpressionAttributeValues: item.expressionAttributeValues,
    };
    console.log("params", params);
    const result = await this.docClient.send(new QueryCommand(params));
    console.log("result", result);
    return {
      items: result.Items || [],
      lastEvaluatedKey: result.LastEvaluatedKey,
      count: result.Count || 0,
    };
  }

  async scan(config, filters = {}) {
    const params = {
      TableName: config.tableName, // Table name from service layer
      ...(config.limit && { Limit: config.limit }),
      ...(config.startKey && { ExclusiveStartKey: config.startKey }),
    };

    // Add filters if provided
    if (Object.keys(filters).length > 0) {
      const filterExpressions = [];
      const expressionAttributeValues = {};
      const expressionAttributeNames = {};

      Object.keys(filters).forEach((key) => {
        if (key !== "pagination") {
          filterExpressions.push(`#${key} = :${key}`);
          expressionAttributeNames[`#${key}`] = key;
          expressionAttributeValues[`:${key}`] = filters[key];
        }
      });

      if (filterExpressions.length > 0) {
        params.FilterExpression = filterExpressions.join(" AND ");
        params.ExpressionAttributeNames = expressionAttributeNames;
        params.ExpressionAttributeValues = expressionAttributeValues;
      }
    }

    const result = await this.docClient.send(new ScanCommand(params));
    console.log("result", result);
    return {
      items: result.Items || [],
      lastEvaluatedKey: result.LastEvaluatedKey,
      count: result.Count || 0,
      scannedCount: result.ScannedCount || 0,
    };
  }


  async findAll(config, filters = {}) {
    return null;
  }
}

module.exports = DynamoDBRepository;
