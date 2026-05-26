// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.20;

contract FundChain {

    struct Campaign {
        uint id;
        address payable owner;
        string title;
        string description;
        uint target;
        uint amountRaised;
        uint deadline;
        bool completed;
    }

    uint public campaignCount;

    mapping(uint => Campaign) public campaigns;

    function createCampaign(
        string memory _title,
        string memory _description,
        uint _target,
        uint _deadline
    ) public {
        require(_target > 0, "Target must be > 0");
        require(_deadline > block.timestamp, "Deadline must be future");

        campaignCount++;

        campaigns[campaignCount] = Campaign(
            campaignCount,
            payable(msg.sender),
            _title,
            _description,
            _target,
            0,
            _deadline,
            false
        );
    }

    function donateToCampaign(uint _id) public payable {
        Campaign storage c = campaigns[_id];

        require(msg.value > 0, "Donation must be > 0");
        require(block.timestamp < c.deadline, "Campaign ended");

        c.owner.transfer(msg.value);
        c.amountRaised += msg.value;

        if (c.amountRaised >= c.target) {
            c.completed = true;
        }
    }

    function getCampaigns() public view returns (Campaign[] memory) {
        Campaign[] memory all = new Campaign[](campaignCount);

        for (uint i = 1; i <= campaignCount; i++) {
            all[i - 1] = campaigns[i];
        }

        return all;
    }
}