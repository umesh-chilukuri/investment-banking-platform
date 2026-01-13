package com.investmentbanking.backend.config;

import org.apache.kafka.clients.admin.NewTopic;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.kafka.config.TopicBuilder;

@Configuration
public class KafkaTopicConfig {

    public static final String DEAL_EVENTS_TOPIC = "deal-events";
    public static final String DEAL_NOTIFICATIONS_TOPIC = "deal-notifications";

    @Bean
    public NewTopic dealEventsTopic() {
        return TopicBuilder.name(DEAL_EVENTS_TOPIC)
                .partitions(3)
                .replicas(1)
                .build();
    }

    @Bean
    public NewTopic dealNotificationsTopic() {
        return TopicBuilder.name(DEAL_NOTIFICATIONS_TOPIC)
                .partitions(3)
                .replicas(1)
                .build();
    }
}
