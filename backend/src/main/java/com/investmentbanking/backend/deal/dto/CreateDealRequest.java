package com.investmentbanking.backend.deal.dto;
import jakarta.validation.constraints.NotBlank;

public class CreateDealRequest {

    @NotBlank(message = "Client name is required")
    private String clientName;

    @NotBlank(message = "Deal type is required")
    private String dealType;

    @NotBlank(message = "Sector is required")
    private String sector;

    // Summary is optional
    private String summary;

    public CreateDealRequest() {}

    public void setClientName(@NotBlank(message = "Client name is required") String clientName) {
        this.clientName = clientName;
    }

    public void setDealType(@NotBlank(message = "Deal type is required") String dealType) {
        this.dealType = dealType;
    }

    public void setSector(@NotBlank(message = "Sector is required") String sector) {
        this.sector = sector;
    }

    public void setSummary(String summary) {
        this.summary = summary;
    }

    public String getClientName() {
        return clientName;
    }

    public String getDealType() {
        return dealType;
    }

    public String getSector() {
        return sector;
    }

    public String getSummary() {
        return summary;
    }
}
