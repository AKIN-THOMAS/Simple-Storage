import ethers from "hardhat";
import { expect } from "chai";
// import { SimpleStorage } from "../types/ethers-contracts/SimpleStorage.js";

describe("SimpleStorage", function () {
  let simpleStorage: any;

  beforeEach(async function () {
    const SimpleStorageFactory = await ethers.getContractFactory("SimpleStorage");
    simpleStorage = await SimpleStorageFactory.deploy();
    await simpleStorage.waitForDeployment();
  });

  it("Should store a number and emit the DataStored event", async function () {
    const value = 100n;

    await expect(simpleStorage.store(value))
      .to.emit(simpleStorage, "DataStored")
      .withArgs(value);

    const storedValue = await simpleStorage.storedData();
    expect(storedValue).to.equal(value);
  });

  it("Should add a person and emit PersonAdded event", async function () {
    const name = "Alice";
    const favNum = 42n;

    await expect(simpleStorage.addPerson(name, favNum))
      .to.emit(simpleStorage, "PersonAdded")
      .withArgs(name, favNum);  

    const person = await simpleStorage.listOfPeople(0);
    expect(person.name).to.equal(name);
    expect(person.favNum).to.equal(favNum);

    const favFromMapping = await simpleStorage.nameToFav(name);
    expect(favFromMapping).to.equal(favNum);
  });

  it("Should handle multiple people correctly", async function () {
    const people = [
      { name: "Alice", favNum: 42n },
      { name: "Bob", favNum: 7n },
      { name: "Charlie", favNum: 99n },
    ];

    for (const p of people) {
      await expect(simpleStorage.addPerson(p.name, p.favNum))
        .to.emit(simpleStorage, "PersonAdded")
        .withArgs(p.name, p.favNum);
    }

    const totalPeople = await simpleStorage.listOfPeople(2);
    expect(totalPeople.name).to.equal("Charlie");

    const favNumBob = await simpleStorage.nameToFav("Bob");
    expect(favNumBob).to.equal(7n);
  });

  it("Should update storedData multiple times correctly", async function () {
    const values = [1n, 2n, 555n, 9999n];

    for (const v of values) {
      await expect(simpleStorage.store(v))
        .to.emit(simpleStorage, "DataStored")
        .withArgs(v);
      const stored = await simpleStorage.storedData();
      expect(stored).to.equal(v);
    }
  });
});
