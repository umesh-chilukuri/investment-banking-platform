package com.investmentbanking.backend.deal.model;

import com.investmentbanking.backend.common.enums.DealStage;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.Instant;
import java.util.ArrayList;
import java.util.List;

@Document(collection = "deals")
public class Deal {

    @Id
    private String id;

    private String clientName;
    private String dealType;
    private String sector;

    // Sensitive – ADMIN only
    private Long dealValue;

    private DealStage currentStage;
    private String summary;

    private List<DealNote> notes = new ArrayList<>();

    private String createdBy;
    private Instant createdAt;
    private Instant updatedAt;

    public Deal() {}

    public Deal(
            String clientName,
            String dealType,
            String sector,
            String summary,
            String createdBy
    ) {
        this.clientName = clientName;
        this.dealType = dealType;
        this.sector = sector;
        this.summary = summary;
        this.createdBy = createdBy;
        this.currentStage = DealStage.PROSPECT;
        this.createdAt = Instant.now();
        this.updatedAt = Instant.now();
    }

    // -------- Getters & setters --------

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }




    public String getClientName() {
        return clientName;
    }

    public void setClientName(String clientName) {
        this.clientName = clientName;
    }

    public String getDealType() {
        return dealType;
    }

    public void setDealType(String dealType) {
        this.dealType = dealType;
    }

    public String getSector() {
        return sector;
    }

    public void setSector(String sector) {
        this.sector = sector;
    }

    public Long getDealValue() {
        return dealValue;
    }

    public void setDealValue(Long dealValue) {
        this.dealValue = dealValue;
    }

    public DealStage getCurrentStage() {
        return currentStage;
    }

    public void setCurrentStage(DealStage currentStage) {
        this.currentStage = currentStage;
        this.updatedAt = Instant.now();
    }

    public String getSummary() {
        return summary;
    }

    public void setSummary(String summary) {
        this.summary = summary;
        this.updatedAt = Instant.now();
    }

    public List<DealNote> getNotes() {
        return notes;
    }

    public void addNote(DealNote note) {
        this.notes.add(note);
        this.updatedAt = Instant.now();
    }

    public String getCreatedBy() {
        return createdBy;
    }
}
