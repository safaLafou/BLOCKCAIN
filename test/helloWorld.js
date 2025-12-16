const HelloWorld = artifacts.require("HelloWorld");

contract("HelloWorld", (accounts) => {
  it("should set name via setName()", async () => {
    const instance = await HelloWorld.deployed();
    await instance.setName("User Name", { from: accounts[0] });
    const result = await instance.yourName();
    assert.equal(result, "User Name", "the name was not set correctly");
  });
});
