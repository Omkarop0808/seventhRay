package com.seventhray.contracts.service;

import com.seventhray.contracts.dto.WorkflowHistoryDto;
import com.seventhray.contracts.entity.Contract;
import com.seventhray.contracts.entity.WorkflowHistory;
import com.seventhray.contracts.repository.ContractRepository;
import com.seventhray.contracts.repository.WorkflowHistoryRepository;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service

public class ContractService {

    private final ContractRepository contractRepository;
    private final WorkflowHistoryRepository historyRepository;

    public ContractService(ContractRepository contractRepository, WorkflowHistoryRepository historyRepository) {
        this.contractRepository = contractRepository;
        this.historyRepository = historyRepository;
    }

    public Page<Contract> getContracts(String search, String status, Pageable pageable) {
        String searchParam = (search != null && !search.trim().isEmpty()) ? "%" + search.trim().toLowerCase() + "%" : null;
        String statusParam = (status != null && !status.trim().isEmpty()) ? status.trim() : null;
        return contractRepository.findContractsWithFilters(statusParam, searchParam, pageable);
    }

    public Contract getContractById(UUID id) {
        return contractRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Contract not found with id: " + id));
    }

    public List<WorkflowHistoryDto> getContractHistory(UUID id) {
        // Verify contract exists
        if (!contractRepository.existsById(id)) {
            throw new RuntimeException("Contract not found with id: " + id);
        }

        List<WorkflowHistory> history = historyRepository.findByContractIdOrderByChangedAtDesc(id);
        
        return history.stream().map(h -> new WorkflowHistoryDto(
                        h.getId(),
                        h.getPreviousStatus(),
                        h.getNewStatus(),
                        h.getChangedBy(),
                        h.getChangedAt()
                )).collect(Collectors.toList());
    }
}
