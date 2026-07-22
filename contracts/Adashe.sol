// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract Adashe {

    uint public noOfPeople;
    uint8 public maxPeople;
    uint256 public amountPerHead;
    uint64 public duration;
    uint8 currentTurn;

    enum Status {
        PENDING,
        PAID,
        PACKED
    }

    struct Person {
        string name;
        address addr;
        uint8 turn;
        Status paymentStatus;
    }

    mapping(uint => Person) adashePeople;
    mapping(address => bool) public hasPaidFully;
    mapping(address => bool) public isMember;

    uint public peopleWhoHavePaid;
    uint public currentCollector = 1;

    // ---- EVENTS ----
    event MemberRegistered(address indexed member, string name, uint8 turn);
    event ContributionPaid(address indexed payer, uint256 amount);
    event PayoutCollected(address indexed collector, uint turn);

    // ---- MODIFIERS ----
    modifier notFull() {
        require(noOfPeople < maxPeople, "Adashe is full");
        _;
    }

    modifier exactAmount() {
        require(msg.value == amountPerHead, "You paid the wrong amount");
        _;
    }

    modifier hasNotPaid() {
        require(!hasPaidFully[msg.sender], "You have paid already");
        _;
    }

    modifier isPending() {
        require(
            adashePeople[currentCollector].paymentStatus == Status.PENDING,
            "Already collected your payment, not your turn"
        );
        _;
    }

    constructor(uint8 _maxAmountOfPeople, uint _amount, uint64 _duration) {
        maxPeople = _maxAmountOfPeople;
        amountPerHead = _amount;
        duration = _duration;
    }

    function registerForAdashe(string memory _name) public notFull returns (uint turn_) {
        require(msg.sender != address(0), "Address zero detected");

        noOfPeople++;
        currentTurn++;

        adashePeople[noOfPeople] = Person({
            name: _name,
            addr: msg.sender,
            turn: currentTurn,
            paymentStatus: Status.PENDING
        });

        emit MemberRegistered(msg.sender, _name, currentTurn);

        return currentTurn;
    }

    function getAdasheMember(uint _personId) public view returns (Person memory person_) {
        person_ = adashePeople[_personId];
    }

    function payYourAdasheContribution() public payable exactAmount hasNotPaid {
        hasPaidFully[msg.sender] = true;
        isMember[msg.sender] = true;

        peopleWhoHavePaid++;

        emit ContributionPaid(msg.sender, msg.value);
    }

    function whoseTurn() public isPending {
        adashePeople[currentCollector].paymentStatus = Status.PACKED;

        emit PayoutCollected(adashePeople[currentCollector].addr, currentCollector);

        currentCollector++;
    }
}
