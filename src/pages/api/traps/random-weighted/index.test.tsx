import type { NextApiRequest, NextApiResponse } from "next";
import handler from "./index";
import { ATTRIBUTE_LIST_ENDPOINTS } from "../../constants";
import { getRandomElementFromWeightedList } from "../../utils";

jest.mock("../../constants", () => ({
    ATTRIBUTE_LIST_ENDPOINTS: {
        "trap-type": { spike: 1, poison: 1 },
        "trap-trigger": { pressure: 1, tripwire: 1 },
        "trap-effect": { damage: 1, alarm: 1 },
        "trap-danger": { low: 1, high: 1 },
    },
}));

jest.mock("../../utils", () => ({
    getRandomElementFromWeightedList: jest.fn(),
}));

type JsonResponse = {
    status: jest.Mock;
    json: jest.Mock;
};

describe("traps/random-weighted handler", () => {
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

    it("returns a random value for each trap attribute", async () => {
        mockedGetRandomElementFromWeightedList
            .mockReturnValueOnce("spike")
            .mockReturnValueOnce("pressure")
            .mockReturnValueOnce("damage")
            .mockReturnValueOnce("high");

        const req = {} as NextApiRequest;
        const res = createRes() as unknown as NextApiResponse;

        await handler(req, res);

        expect(mockedGetRandomElementFromWeightedList).toHaveBeenCalledTimes(4);
        expect(mockedGetRandomElementFromWeightedList).toHaveBeenNthCalledWith(1, ATTRIBUTE_LIST_ENDPOINTS["trap-type"]);
        expect(mockedGetRandomElementFromWeightedList).toHaveBeenNthCalledWith(2, ATTRIBUTE_LIST_ENDPOINTS["trap-trigger"]);
        expect(mockedGetRandomElementFromWeightedList).toHaveBeenNthCalledWith(3, ATTRIBUTE_LIST_ENDPOINTS["trap-effect"]);
        expect(mockedGetRandomElementFromWeightedList).toHaveBeenNthCalledWith(4, ATTRIBUTE_LIST_ENDPOINTS["trap-danger"]);

        expect(res.status).toHaveBeenCalledWith(200);
        expect(res.json).toHaveBeenCalledWith({
            type: "spike",
            trigger: "pressure",
            effect: "damage",
            danger: "high",
        });
    });

    it("does not add extra fields", async () => {
        mockedGetRandomElementFromWeightedList
            .mockReturnValueOnce("poison")
            .mockReturnValueOnce("tripwire")
            .mockReturnValueOnce("alarm")
            .mockReturnValueOnce("low");

        const req = {} as NextApiRequest;
        const res = createRes() as unknown as NextApiResponse;

        await handler(req, res);

        expect(res.json).toHaveBeenCalledWith(
            expect.objectContaining({
                type: "poison",
                trigger: "tripwire",
                effect: "alarm",
                danger: "low",
            })
        );
        expect(res.json).toHaveBeenCalledWith(
            expect.not.objectContaining({
                value: expect.anything(),
                level: expect.anything(),
                isLocked: expect.anything(),
            })
        );
    });
});