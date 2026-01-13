package com.investmentbanking.backend.kafka;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.investmentbanking.backend.config.KafkaTopicConfig;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Service;

import java.util.Map;

@Service
public class DealEventConsumer {

    private static final Logger logger = LoggerFactory.getLogger(DealEventConsumer.class);
    private final ObjectMapper objectMapper;
    private final KafkaTemplate<String, String> kafkaTemplate;

    public DealEventConsumer(ObjectMapper objectMapper, KafkaTemplate<String, String> kafkaTemplate) {
        this.objectMapper = objectMapper;
        this.kafkaTemplate = kafkaTemplate;
    }

    @KafkaListener(topics = KafkaTopicConfig.DEAL_EVENTS_TOPIC, groupId = "investment-banking-group")
    public void consumeDealEvent(String message) {
        try {
            Map<String, Object> event = objectMapper.readValue(message, Map.class);
            String eventType = (String) event.get("eventType");

            logger.info("Received event: {} - {}", eventType, event);

            // Process different event types
            switch (eventType) {
                case "DEAL_CREATED":
                    handleDealCreated(event);
                    break;
                case "DEAL_STAGE_UPDATED":
                    handleDealStageUpdated(event);
                    break;
                case "DEAL_VALUE_UPDATED":
                    handleDealValueUpdated(event);
                    break;
                case "DEAL_NOTE_ADDED":
                    handleDealNoteAdded(event);
                    break;
                case "DEAL_DELETED":
                    handleDealDeleted(event);
                    break;
                default:
                    logger.warn("Unknown event type: {}", eventType);
            }

        } catch (JsonProcessingException e) {
            logger.error("Failed to parse event message: {}", message, e);
        }
    }

    private void handleDealCreated(Map<String, Object> event) {
        String dealId = (String) event.get("dealId");
        String clientName = (String) event.get("clientName");
        String dealType = (String) event.get("dealType");

        logger.info("Processing DEAL_CREATED: Deal {} for client {} of type {}",
                dealId, clientName, dealType);

        // Send notification
        sendNotification(String.format("New deal created: %s for client %s", dealType, clientName));
    }

    private void handleDealStageUpdated(Map<String, Object> event) {
        String dealId = (String) event.get("dealId");
        String oldStage = (String) event.get("oldStage");
        String newStage = (String) event.get("newStage");

        logger.info("Processing DEAL_STAGE_UPDATED: Deal {} moved from {} to {}",
                dealId, oldStage, newStage);

        // Send notification
        sendNotification(String.format("Deal %s stage updated from %s to %s", dealId, oldStage, newStage));
    }

    private void handleDealValueUpdated(Map<String, Object> event) {
        String dealId = (String) event.get("dealId");
        Object newValue = event.get("newValue");

        logger.info("Processing DEAL_VALUE_UPDATED: Deal {} value updated to {}", dealId, newValue);

        // Send notification for high-value deals
        if (newValue instanceof Number && ((Number) newValue).longValue() > 1000000) {
            sendNotification(String.format("High-value deal alert: Deal %s valued at %s", dealId, newValue));
        }
    }

    private void handleDealNoteAdded(Map<String, Object> event) {
        String dealId = (String) event.get("dealId");
        String note = (String) event.get("note");

        logger.info("Processing DEAL_NOTE_ADDED: Note added to deal {}", dealId);

        // Could trigger notifications to relevant stakeholders
        sendNotification(String.format("New note added to deal %s", dealId));
    }

    private void handleDealDeleted(Map<String, Object> event) {
        String dealId = (String) event.get("dealId");

        logger.info("Processing DEAL_DELETED: Deal {} has been deleted", dealId);

        // Send notification
        sendNotification(String.format("Deal %s has been deleted", dealId));
    }

    private void sendNotification(String message) {
        try {
            String notificationJson = objectMapper.writeValueAsString(Map.of(
                    "message", message,
                    "timestamp", System.currentTimeMillis()));

            kafkaTemplate.send(KafkaTopicConfig.DEAL_NOTIFICATIONS_TOPIC, notificationJson);
            logger.info("Notification sent: {}", message);
        } catch (JsonProcessingException e) {
            logger.error("Failed to send notification: {}", message, e);
        }
    }
}
