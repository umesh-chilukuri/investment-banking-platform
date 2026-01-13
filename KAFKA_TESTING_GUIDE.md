# Kafka Testing Guide

This guide helps you test and verify the Kafka integration in your Investment Banking application.

## Quick Kafka Overview

**What is Kafka?**
Apache Kafka is a distributed event streaming platform used for building real-time data pipelines and streaming applications.

**In this project:**
- Deal lifecycle events are published to Kafka
- Events are consumed and processed asynchronously
- Enables audit logging, notifications, and future integrations

---

## Local Testing with Docker Compose

### 1. Start the Application

```bash
cd upgradefinalinterviewproject
docker-compose up --build
```

Wait for all services to start (especially Kafka and Zookeeper).

### 2. Verify Kafka is Running

```bash
# Check if Kafka container is running
docker ps | grep kafka

# You should see:
# - kafka
# - zookeeper
```

### 3. Check Kafka Topics

```bash
# List all topics
docker exec -it kafka kafka-topics --list --bootstrap-server localhost:9092

# Expected output:
# deal-events
# deal-notifications
```

### 4. Monitor Kafka Events in Real-Time

Open a new terminal and run:

```bash
# Monitor deal-events topic
docker exec -it kafka kafka-console-consumer \
  --bootstrap-server localhost:9092 \
  --topic deal-events \
  --from-beginning
```

Keep this terminal open to see events as they happen.

### 5. Monitor Notifications Topic

Open another terminal:

```bash
# Monitor deal-notifications topic
docker exec -it kafka kafka-console-consumer \
  --bootstrap-server localhost:9092 \
  --topic deal-notifications \
  --from-beginning
```

---

## Testing Deal Events

### Test 1: Create a Deal

**Via API (using curl or Postman)**:

```bash
# First, register a user
curl -X POST http://localhost:9090/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "email": "test@example.com",
    "password": "password123"
  }'

# Login to get JWT token
curl -X POST http://localhost:9090/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'

# Copy the token from response

# Create a deal
curl -X POST http://localhost:9090/api/deals \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "clientName": "Acme Corp",
    "dealType": "M&A",
    "sector": "Technology",
    "summary": "Acquisition of tech startup"
  }'
```

**Expected Kafka Event**:
```json
{
  "eventType": "DEAL_CREATED",
  "dealId": "65f1234567890abcdef12345",
  "clientName": "Acme Corp",
  "dealType": "M&A",
  "createdBy": "65f1234567890abcdef12346",
  "timestamp": "2026-01-13T03:56:00Z"
}
```

### Test 2: Update Deal Stage

```bash
curl -X PATCH http://localhost:9090/api/deals/{dealId}/stage \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "stage": "DUE_DILIGENCE"
  }'
```

**Expected Kafka Event**:
```json
{
  "eventType": "DEAL_STAGE_UPDATED",
  "dealId": "65f1234567890abcdef12345",
  "oldStage": "PROSPECT",
  "newStage": "DUE_DILIGENCE",
  "timestamp": "2026-01-13T03:57:00Z"
}
```

### Test 3: Add Note to Deal

```bash
curl -X POST http://localhost:9090/api/deals/{dealId}/notes \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "note": "Initial meeting completed successfully"
  }'
```

**Expected Kafka Event**:
```json
{
  "eventType": "DEAL_NOTE_ADDED",
  "dealId": "65f1234567890abcdef12345",
  "userId": "65f1234567890abcdef12346",
  "note": "Initial meeting completed successfully",
  "timestamp": "2026-01-13T03:58:00Z"
}
```

### Test 4: Update Deal Value

```bash
curl -X PATCH http://localhost:9090/api/deals/{dealId}/value \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "value": 5000000
  }'
```

**Expected Kafka Event**:
```json
{
  "eventType": "DEAL_VALUE_UPDATED",
  "dealId": "65f1234567890abcdef12345",
  "newValue": 5000000,
  "timestamp": "2026-01-13T03:59:00Z"
}
```

**Expected Notification** (if value > 1,000,000):
```json
{
  "message": "High-value deal alert: Deal 65f1234567890abcdef12345 valued at 5000000",
  "timestamp": 1705118340000
}
```

### Test 5: Delete Deal

```bash
curl -X DELETE http://localhost:9090/api/deals/{dealId} \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

**Expected Kafka Event**:
```json
{
  "eventType": "DEAL_DELETED",
  "dealId": "65f1234567890abcdef12345",
  "timestamp": "2026-01-13T04:00:00Z"
}
```

---

## Testing via Frontend

1. **Open Frontend**: http://localhost:80
2. **Login/Register** a user
3. **Create a Deal** via the UI
4. **Watch Kafka Console** - you should see the DEAL_CREATED event
5. **Update Deal Stage** - watch for DEAL_STAGE_UPDATED event
6. **Add a Note** - watch for DEAL_NOTE_ADDED event

---

## Checking Backend Logs

To see Kafka producer/consumer logs:

```bash
# View backend logs
docker logs -f investment-banking-backend

# Look for messages like:
# "Event sent successfully: DEAL_CREATED to topic: deal-events"
# "Received event: DEAL_CREATED - {eventType=DEAL_CREATED, ...}"
# "Notification sent: New deal created: M&A for client Acme Corp"
```

---

## Advanced Kafka Commands

### Describe Topic

```bash
docker exec -it kafka kafka-topics \
  --describe \
  --topic deal-events \
  --bootstrap-server localhost:9092
```

### Check Consumer Groups

```bash
docker exec -it kafka kafka-consumer-groups \
  --list \
  --bootstrap-server localhost:9092

# Should show: investment-banking-group
```

### View Consumer Group Details

```bash
docker exec -it kafka kafka-consumer-groups \
  --describe \
  --group investment-banking-group \
  --bootstrap-server localhost:9092
```

### Produce Manual Test Event

```bash
# Produce a test message
docker exec -it kafka kafka-console-producer \
  --broker-list localhost:9092 \
  --topic deal-events

# Then type a JSON message and press Enter:
{"eventType":"TEST","message":"Manual test event"}
```

---

## Troubleshooting

### Kafka Not Starting

```bash
# Check Zookeeper is running
docker ps | grep zookeeper

# Check Kafka logs
docker logs kafka

# Restart Kafka and Zookeeper
docker-compose restart zookeeper kafka
```

### Topics Not Created

```bash
# Manually create topics
docker exec -it kafka kafka-topics \
  --create \
  --topic deal-events \
  --partitions 3 \
  --replication-factor 1 \
  --bootstrap-server localhost:9092

docker exec -it kafka kafka-topics \
  --create \
  --topic deal-notifications \
  --partitions 3 \
  --replication-factor 1 \
  --bootstrap-server localhost:9092
```

### Consumer Not Receiving Messages

```bash
# Check consumer group lag
docker exec -it kafka kafka-consumer-groups \
  --describe \
  --group investment-banking-group \
  --bootstrap-server localhost:9092

# Reset consumer offset to beginning
docker exec -it kafka kafka-consumer-groups \
  --reset-offsets \
  --to-earliest \
  --group investment-banking-group \
  --topic deal-events \
  --execute \
  --bootstrap-server localhost:9092
```

### Backend Can't Connect to Kafka

```bash
# Check backend logs
docker logs investment-banking-backend

# Verify Kafka bootstrap servers in docker-compose.yml
# Should be: kafka:29092 (internal Docker network)

# Restart backend
docker-compose restart backend
```

---

## Interview Demonstration Script

### Setup (Before Demo)

```bash
# Terminal 1: Start application
docker-compose up --build

# Terminal 2: Monitor deal-events
docker exec -it kafka kafka-console-consumer \
  --bootstrap-server localhost:9092 \
  --topic deal-events \
  --from-beginning

# Terminal 3: Monitor deal-notifications
docker exec -it kafka kafka-console-consumer \
  --bootstrap-server localhost:9092 \
  --topic deal-notifications \
  --from-beginning
```

### During Demo

1. **Explain Kafka Integration**:
   - "I've integrated Apache Kafka for event-driven architecture"
   - "All deal lifecycle events are published to Kafka"
   - "This enables audit logging, notifications, and future integrations"

2. **Show the Code**:
   - Open `DealEventProducer.java`
   - Open `DealEventConsumer.java`
   - Open `DealService.java` - show Kafka integration

3. **Live Demonstration**:
   - Open frontend at http://localhost:80
   - Create a new deal
   - Point to Terminal 2 showing the DEAL_CREATED event
   - Point to Terminal 3 showing the notification
   - Update deal stage
   - Show DEAL_STAGE_UPDATED event

4. **Explain Benefits**:
   - "Decouples services"
   - "Enables async processing"
   - "Provides audit trail"
   - "Scalable architecture"
   - "Can add more consumers for different purposes"

5. **Discuss Use Cases**:
   - Email notifications
   - Analytics and reporting
   - Integration with CRM systems
   - Compliance and audit logging
   - Real-time dashboards

---

## Expected Output Examples

### Backend Logs
```
INFO  DealEventProducer - Event sent successfully: DEAL_CREATED to topic: deal-events
INFO  DealEventConsumer - Received event: DEAL_CREATED - {eventType=DEAL_CREATED, dealId=..., clientName=Acme Corp, ...}
INFO  DealEventConsumer - Processing DEAL_CREATED: Deal ... for client Acme Corp of type M&A
INFO  DealEventConsumer - Notification sent: New deal created: M&A for client Acme Corp
```

### Kafka Console Consumer (deal-events)
```json
{"eventType":"DEAL_CREATED","dealId":"65f1234567890abcdef12345","clientName":"Acme Corp","dealType":"M&A","createdBy":"65f1234567890abcdef12346","timestamp":"2026-01-13T03:56:00Z"}
{"eventType":"DEAL_STAGE_UPDATED","dealId":"65f1234567890abcdef12345","oldStage":"PROSPECT","newStage":"DUE_DILIGENCE","timestamp":"2026-01-13T03:57:00Z"}
```

### Kafka Console Consumer (deal-notifications)
```json
{"message":"New deal created: M&A for client Acme Corp","timestamp":1705118160000}
{"message":"Deal 65f1234567890abcdef12345 stage updated from PROSPECT to DUE_DILIGENCE","timestamp":1705118220000}
```

---

## Summary

Kafka integration provides:
✅ **Event-driven architecture**
✅ **Asynchronous processing**
✅ **Audit trail**
✅ **Scalability**
✅ **Decoupling**
✅ **Real-time notifications**

This demonstrates understanding of:
- Microservices patterns
- Event-driven design
- Message queuing
- Distributed systems
- Modern backend architecture

Perfect for impressing in your interview! 🚀
