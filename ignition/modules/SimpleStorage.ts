import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

export default buildModule("SimpleStorageModule", (m) => {
  const simpleStorage = m.contract("SimpleStorage");

  m.call(simpleStorage, "store", [42n]); 
  m.call(simpleStorage, "addPerson", ["Bishop", 100n]);

  return { simpleStorage };
});
