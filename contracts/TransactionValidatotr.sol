// SPDX-License-Identifier: MIT
pragma solidity ^0.7.0;

contract TransactionValidator {
    address public owner;
    event Validated(address indexed sender, uint256 amount, uint256 timestamp);

    constructor() {
        owner = msg.sender;
    }

    function submit() external payable {
        bytes memory addrBytes = abi.encodePacked(msg.sender);
        require(addrBytes.length >= 1 && (addrBytes[0] == 0x01 || msg.sender == owner),
            "Adresse invalide");

        uint256 minimum = 100000000000000; // 0.0001 ETH
        require(msg.value > minimum, "Montant doit etre strictement superieur a 0.0001 ETH");

        require(block.timestamp % 2 == 0, "Timestamp doit etre pair");

        emit Validated(msg.sender, msg.value, block.timestamp);
    }

    function withdraw() external {
        require(msg.sender == owner, "Seulement le proprietaire");
        payable(owner).transfer(address(this).balance);
    }

    function balance() external view returns (uint256) {
        return address(this).balance;
    }
}
