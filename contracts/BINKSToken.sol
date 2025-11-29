// SPDX-License-Identifier: MIT
pragma solidity ^0.8.27;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

/**
 * @title BINKSToken
 * @dev ERC-20 token for the waste-to-token rewards system
 * Only the RewardContract can mint new tokens
 */
contract BINKSToken is ERC20, Ownable {
    // Authorized minter address (RewardContract)
    address public rewardContract;

    // SVG Logo stored on-chain (black background + neon green)
    string public constant SVG_LOGO =
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><defs><style>.binks-black{fill:#000000}.binks-green{fill:#39FF14}</style></defs><rect class="binks-black" width="200" height="200"/><circle class="binks-green" cx="100" cy="100" r="60"/><text x="100" y="115" font-size="48" font-weight="bold" fill="#000000" text-anchor="middle" font-family="Arial">B</text></svg>';

    event RewardContractSet(address indexed newContract);

    constructor() ERC20("BINKS Token", "BINKS") Ownable(msg.sender) {
        // Initial supply is 0, tokens are minted only on waste disposal
    }

    /**
     * @dev Set the authorized RewardContract address
     * @param _rewardContract Address of the RewardContract
     */
    function setRewardContract(address _rewardContract) external onlyOwner {
        require(_rewardContract != address(0), "Invalid address");
        rewardContract = _rewardContract;
        emit RewardContractSet(_rewardContract);
    }

    /**
     * @dev Mint tokens to a user
     * Only callable by the authorized RewardContract
     */
    function mint(address to, uint256 amount) external {
        require(msg.sender == rewardContract, "Only RewardContract can mint");
        require(to != address(0), "Cannot mint to zero address");
        _mint(to, amount);
    }

    /**
     * @dev Returns the number of decimals used
     */
    function decimals() public pure override returns (uint8) {
        return 18;
    }

    /**
     * @dev Get the SVG logo as a data URI
     */
    function getLogoDataURI() external pure returns (string memory) {
        return
            string(
                abi.encodePacked(
                    "data:image/svg+xml;utf8,",
                    SVG_LOGO
                )
            );
    }
}
