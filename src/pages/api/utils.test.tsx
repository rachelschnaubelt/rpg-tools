import { getRandomElementFromWeightedList, getValidEndpoints } from "./utils";

describe("utils", () => {
    describe("getValidEndpoints", () => {
        it("returns the keys from the endpoint list", () => {
            const endpointList = {
                "first-endpoint": { a: 1 },
                "second-endpoint": { b: 2 },
                "third-endpoint": { c: 3 },
            };

            expect(getValidEndpoints(endpointList)).toEqual([
                "first-endpoint",
                "second-endpoint",
                "third-endpoint",
            ]);
        });

        it("returns an empty array for an empty endpoint list", () => {
            expect(getValidEndpoints({})).toEqual([]);
        });
    });

    describe("getRandomElementFromWeightedList", () => {
        afterEach(() => {
            jest.restoreAllMocks();
        });

        it("returns the first matching option when Math.random is low", () => {
            jest.spyOn(Math, "random").mockReturnValue(0);

            const result = getRandomElementFromWeightedList({
                alpha: 1,
                beta: 1,
                gamma: 1,
            });

            expect(result).toBe("alpha");
        });

        it("returns a later option when Math.random falls into its range", () => {
            jest.spyOn(Math, "random").mockReturnValue(0.6);

            const result = getRandomElementFromWeightedList({
                alpha: 1,
                beta: 1,
                gamma: 1,
            });

            expect(result).toBe("beta");
        });

        it("throws when the weighted list is empty", () => {
            expect(() => getRandomElementFromWeightedList({})).toThrow(
                "Error getting random element from weighted attribute list"
            );
        });
    });
});