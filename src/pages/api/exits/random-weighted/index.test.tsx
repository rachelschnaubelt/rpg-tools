import type { NextApiRequest, NextApiResponse } from "next";
import handler from "./index";
import { ATTRIBUTE_LIST_ENDPOINTS } from "../../constants";
import { getRandomElementFromWeightedList } from "../../utils";

jest.mock("../../constants", () => ({
    ATTRIBUTE_LIST_ENDPOINTS: {
        "exit-size": { small: 1, large: 1 },
        "exit-style": { arched: 1, square: 1 },
        "exit-condition": { broken: 1, intact: 1 },
        "exit-material": { wood: 1, stone: 1 },
    },
}));

jest.mock("../../utils", () => ({
    getRandomElementFromWeightedList: jest.fn(),
}));

type JsonResponse = {
    status: jest.Mock;
    json: jest.Mock;
};

describe("exits/random-weighted handler", () => {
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

    it("returns a random value for each exit attribute plus isLocked", async () => {
        mockedGetRandomElementFromWeightedList
            .mockReturnValueOnce("large")
            .mockReturnValueOnce("arched")
            .mockReturnValueOnce("intact")
            .mockReturnValueOnce("stone");

        jest.spyOn(Math, "random").mockReturnValue(0.42);

        const req = {} as NextApiRequest;
        const res = createRes() as unknown as NextApiResponse;

        await handler(req, res);

        expect(mockedGetRandomElementFromWeightedList).toHaveBeenCalledTimes(4);
        expect(mockedGetRandomElementFromWeightedList).toHaveBeenNthCalledWith(1, ATTRIBUTE_LIST_ENDPOINTS["exit-size"]);
        expect(mockedGetRandomElementFromWeightedList).toHaveBeenNthCalledWith(2, ATTRIBUTE_LIST_ENDPOINTS["exit-style"]);
        expect(mockedGetRandomElementFromWeightedList).toHaveBeenNthCalledWith(3, ATTRIBUTE_LIST_ENDPOINTS["exit-condition"]);
        expect(mockedGetRandomElementFromWeightedList).toHaveBeenNthCalledWith(4, ATTRIBUTE_LIST_ENDPOINTS["exit-material"]);

        expect(res.status).toHaveBeenCalledWith(200);
        expect(res.json).toHaveBeenCalledWith({
            size: "large",
            style: "arched",
            condition: "intact",
            material: "stone",
            isLocked: false,
        });
    });

    it("sets isLocked based on Math.random", async () => {
        mockedGetRandomElementFromWeightedList
            .mockReturnValueOnce("small")
            .mockReturnValueOnce("square")
            .mockReturnValueOnce("broken")
            .mockReturnValueOnce("wood");

        jest.spyOn(Math, "random").mockReturnValue(0.99);

        const req = {} as NextApiRequest;
        const res = createRes() as unknown as NextApiResponse;

        await handler(req, res);

        expect(res.json).toHaveBeenCalledWith(
            expect.objectContaining({
                isLocked: true,
            })
        );
    });
});