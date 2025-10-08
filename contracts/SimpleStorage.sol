// SPDX-License-Identifier: MIT

pragma solidity ^0.8.19;

contract SimpleStorage {
    uint256 public storedData;

    struct People {
        string name;
        uint256 favNum;
    }

    People[] public listOfPeople;
    mapping(string => uint256) public nameToFav;

    event PersonAdded(string name, uint256 favNum);
    event DataStored(uint256 data);


    function addPerson(string memory _name, uint256 _favNum) public{
        People memory newPerson = People(_name, _favNum);
        listOfPeople.push(newPerson);
        nameToFav[_name] = _favNum;
        emit PersonAdded(_name, _favNum);
    }

    function store(uint256 _data) public {
        storedData = _data;
        emit DataStored(_data);
    }


}