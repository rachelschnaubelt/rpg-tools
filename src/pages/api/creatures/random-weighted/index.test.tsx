import type { NextApiRequest, NextApiResponse } from "next";
import handler from "./index";
import { ATTRIBUTE_LIST_ENDPOINTS } from "../../constants";
import { getRandomElementFromWeightedList } from "../../utils";

jest.mock("../../constants", () => ({
    ATTRIBUTE_LIST_ENDPOINTS: {
        "creature-size": { small: 1, large: 1 },
        "creature-type": { beast: 1, undead: 1 },
        "creature-condition": { healthy: 1, wounded: 1 },
        "creature-behavior": { aggressive: 1, passive: 1 },
    },
}));

jest.mock("../../utils", () => ({
    getRandomElementFromWeightedList: jest.fn(),
}));

type JsonResponse = {
    status: jest.Mock;
    json: jest.Mock;
};

describe("creatures/random-weighted handler", () => {
    const mockedGetRandomElementFromWeightedList = getRandomElementFromWeightedList as jest.MockedFunction<
        typeof getRandomElementFromWeightedList
    >;

    afterEach(() => {
        jest.restoreAllMocks();
        mockedGetRandomElementFromWeightedList.mockReset();
    });

    const createRes = (): JsonResponse => {
        const json = jest.fn();
        const status = jest.fn().mockReturnValue({ json });

        return { status, json };
    };

    it("returns a random value for each creature attribute plus healthPercentage", async () => {
        mockedGetRandomElementFromWeightedList
            .mockReturnValueOnce("small")
            .mockReturnValueOnce("beast")
            .mockReturnValueOnce("healthy")
            .mockReturnValueOnce("aggressive");

        jest.spyOn(Math, "random").mockReturnValue(0.42);

        const req = {} as NextApiRequest;
        const res = createRes() as unknown as NextApiResponse;

        await handler(req, res);

        expect(mockedGetRandomElementFromWeightedList).toHaveBeenCalledTimes(4);
        expect(mockedGetRandomElementFromWeightedList).toHaveBeenNthCalledWith(1, ATTRIBUTE_LIST_ENDPOINTS["creature-size"]);
        expect(mockedGetRandomElementFromWeightedList).toHaveBeenNthCalledWith(2, ATTRIBUTE_LIST_ENDPOINTS["creature-type"]);
        expect(mockedGetRandomElementFromWeightedList).toHaveBeenNthCalledWith(3, ATTRIBUTE_LIST_ENDPOINTS["creature-condition"]);
        expect(mockedGetRandomElementFromWeightedList).toHaveBeenNthCalledWith(4, ATTRIBUTE_LIST_ENDPOINTS["creature-behavior"]);

        expect(res.status).toHaveBeenCalledWith(200);
        expect(res.json).toHaveBeenCalledWith({
            size: "small",
            type: "beast",
            condition: "healthy",
            behavior: "aggressive",
            healthPercentage: 42,
        });
    });

    it("always sets healthPercentage to a whole number from 1 to 100", async () => {
        mockedGetRandomElementFromWeightedList
            .mockReturnValueOnce("small")
            .mockReturnValueOnce("beast")
            .mockReturnValueOnce("healthy")
            .mockReturnValueOnce("aggressive");

        jest.spyOn(Math, "random").mockReturnValue(0.01);

        const req = {} as NextApiRequest;
        const res = createRes() as unknown as NextApiResponse;

        await handler(req, res);

        expect(res.json).toHaveBeenCalledWith(
            expect.objectContaining({
                healthPercentage: 1,
            })
        );
    });
});