import {test, expect} from '@playwright/test';

test("Page has title", async ({page}) => {
    await page.goto('https://qa.akitra.net/');
    const title =await page.title(/Welcome to Andromeda/);
    expect(title).toBe("Welcome to Andromeda");
})


//To skip a test
test.skip("Skip this test", async ({page}) => {
    console.log("This test is skipped");
})


//Assertions
test("Test Assertions", async ({page}) => {
    expect("Saurabh").toBe("Saurabh");
    expect(100).toBeGreaterThan(50);
    expect([1,2,3]).toContain(2);
    expect("String is not empty").toBeTruthy();
    expect(null).toBeNull();
    expect(undefined).toBeUndefined();
    expect({name: "Saurabh", age: 20}).toEqual({name: "Saurabh", age: 20});
    expect(3.14).toBeCloseTo(3.14159, 2);
    expect("Hello World").toMatch(/World/);
    expect([1, 2, 3, 4, 5]).toHaveLength(5);
    expect({name: "Saurabh", age: 20}).toHaveProperty("age");
    expect(new Set([1, 2, 3])).toContain(2);
    expect(Promise.resolve(42)).resolves.toBe(42);
    expect(() => { throw new Error("Test error") }).toThrow("Test error");
    expect(Date.now()).toBeGreaterThan(0);
    expect(Buffer.from("test")).toBeInstanceOf(Buffer);
    expect(Symbol("sym")).toBeDefined();
    expect("Saurabh Rautela").includes("Rautela");
    
})