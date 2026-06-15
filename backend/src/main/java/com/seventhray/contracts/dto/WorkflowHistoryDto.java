package com.seventhray.contracts.dto;

import java.time.LocalDateTime;
import java.util.UUID;

public class WorkflowHistoryDto {

    private UUID id;
    private String previousStatus;
    private String newStatus;
    private String changedBy;
    private LocalDateTime changedAt;

    public WorkflowHistoryDto() {}

    public WorkflowHistoryDto(UUID id, String previousStatus, String newStatus, String changedBy, LocalDateTime changedAt) {
        this.id = id;
        this.previousStatus = previousStatus;
        this.newStatus = newStatus;
        this.changedBy = changedBy;
        this.changedAt = changedAt;
    }

    public UUID getId() { return id; }
    public void setId(UUID id) { this.id = id; }
    public String getPreviousStatus() { return previousStatus; }
    public void setPreviousStatus(String previousStatus) { this.previousStatus = previousStatus; }
    public String getNewStatus() { return newStatus; }
    public void setNewStatus(String newStatus) { this.newStatus = newStatus; }
    public String getChangedBy() { return changedBy; }
    public void setChangedBy(String changedBy) { this.changedBy = changedBy; }
    public LocalDateTime getChangedAt() { return changedAt; }
    public void setChangedAt(LocalDateTime changedAt) { this.changedAt = changedAt; }
}
