package com.seventhray.contracts.controller;

import com.seventhray.contracts.dto.WorkflowHistoryDto;
import com.seventhray.contracts.entity.Contract;
import com.seventhray.contracts.service.ContractService;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/contracts")
public class ContractController {

    private final ContractService contractService;

    public ContractController(ContractService contractService) {
        this.contractService = contractService;
    }

    @GetMapping
    public ResponseEntity<Page<Contract>> listContracts(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(required = false) String search,
            @RequestParam(required = false) String status) {
        
        Pageable pageable = PageRequest.of(page, size);
        Page<Contract> contracts = contractService.getContracts(search, status, pageable);
        return ResponseEntity.ok(contracts);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Contract> getContractDetails(@PathVariable UUID id) {
        Contract contract = contractService.getContractById(id);
        return ResponseEntity.ok(contract);
    }

    @GetMapping("/{id}/history")
    public ResponseEntity<List<WorkflowHistoryDto>> getContractHistory(@PathVariable UUID id) {
        List<WorkflowHistoryDto> history = contractService.getContractHistory(id);
        return ResponseEntity.ok(history);
    }
}
