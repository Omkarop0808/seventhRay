package com.seventhray.contracts.repository;

import com.seventhray.contracts.entity.WorkflowHistory;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.UUID;

public interface WorkflowHistoryRepository extends JpaRepository<WorkflowHistory, UUID> {
    
    @Query("SELECT w FROM WorkflowHistory w WHERE w.contract.id = :contractId ORDER BY w.changedAt DESC")
    List<WorkflowHistory> findByContractIdOrderByChangedAtDesc(@Param("contractId") UUID contractId);
}
