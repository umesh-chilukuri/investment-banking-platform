package com.investmentbanking.backend.kafka;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.investmentbanking.backend.config.KafkaTopicConfig;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.HashMap;
import java.util.Map;

@Service
public class DealEventProducer {

    private static final Logger logger = LoggerFactory.getLogger(DealEventProducer.class);
    private final KafkaTemplate<String, String> kafkaTemplate;
    private final ObjectMapper objectMapper;

    public DealEventProducer(KafkaTemplate<String, String> kafkaTemplate, ObjectMapper objectMapper) {
        this.kafkaTemplate = kafkaTemplate;
        this.objectMapper = objectMapper;
    }

    public void sendDealCreatedEvent(String dealId, String clientName, String dealType, String createdBy) {
        Map<String, Object> event = new HashMap<>();
        event.put("eventType", "DEAL_CREATED");
        event.put("dealId", dealId);
        event.put("clientName", clientName);
        event.put("dealType", dealType);
        event.put("createdBy", createdBy);
        event.put("timestamp", Instant.now().toString());

        sendEvent(KafkaTopicConfig.DEAL_EVENTS_TOPIC, dealId, event);
    }

    public void sendDealStageUpdatedEvent(String dealId, String oldStage, String newStage) {
        Map<String, Object> event = new HashMap<>();
        event.put("eventType", "DEAL_STAGE_UPDATED");
        event.put("dealId", dealId);
        event.put("oldStage", oldStage);
        event.put("newStage", newStage);
        event.put("timestamp", Instant.now().toString());

        sendEvent(KafkaTopicConfig.DEAL_EVENTS_TOPIC, dealId, event);
    }

    public void sendDealValueUpdatedEvent(String dealId, Long newValue) {
        Map<String, Object> event = new HashMap<>();
        event.put("eventType", "DEAL_VALUE_UPDATED");
        event.put("dealId", dealId);
        event.put("newValue", newValue);
        event.put("timestamp", Instant.now().toString());

        sendEvent(KafkaTopicConfig.DEAL_EVENTS_TOPIC, dealId, event);
    }

    public void sendDealNoteAddedEvent(String dealId, String userId, String note) {
        Map<String, Object> event = new HashMap<>();
        event.put("eventType", "DEAL_NOTE_ADDED");
        event.put("dealId", dealId);
        event.put("userId", userId);
        event.put("note", note);
        event.put("timestamp", Instant.now().toString());

        sendEvent(KafkaTopicConfig.DEAL_EVENTS_TOPIC, dealId, event);
    }

    public void sendDealDeletedEvent(String dealId) {
        Map<String, Object> event = new HashMap<>();
        event.put("eventType", "DEAL_DELETED");
        event.put("dealId", dealId);
        event.put("timestamp", Instant.now().toString());

        sendEvent(KafkaTopicConfig.DEAL_EVENTS_TOPIC, dealId, event);
    }

    private void sendEvent(String topic, String key, Map<String, Object> event) {
        try {
            String eventJson = objectMapper.writeValueAsString(event);
            kafkaTemplate.send(topic, key, eventJson)
                    .whenComplete((result, ex) -> {
                        if (ex == null) {
                            logger.info("Event sent successfully: {} to topic: {}", event.get("eventType"), topic);
                        } else {
                            logger.error("Failed to send event: {} to topic: {}", event.get("eventType"), topic, ex);
                        }
                    });
        } catch (JsonProcessingException e) {
            logger.error("Failed to serialize event: {}", event, e);
        }
    }
}
