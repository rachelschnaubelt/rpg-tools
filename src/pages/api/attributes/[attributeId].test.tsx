import handler from "./[attributeId]";
import { ATTRIBUTE_LIST_ENDPOINTS, INVALID_ENDPOINT_MESSAGE } from "../constants";
import { getValidEndpoints } from "../utils";

jest.mock("../utils", () => ({
    getValidEndpoints: jest.fn(),
}));

describe("[attributeId] handler", () => {
    afterEach(() => {
        jest.restoreAllMocks();
        jest.clearAllMocks();
    });

    it("returns the matching list keys when includeWeights is not true", () => {
        const logSpy = jest.spyOn(console, "log").mockImplementation(() => undefined);
        (getValidEndpoints as jest.Mock).mockReturnValue([]);

        const req = {
            query: {
                attributeId: "item-type",
                includeWeights: "false",
            },
        } as never;

        const json = jest.fn();
        const status = jest.fn().mockReturnValue({ json });
        const res = { status } as never;

        handler(req, res);

        expect(logSpy).toHaveBeenCalledWith("false");
        expect(status).toHaveBeenCalledWith(200);
        expect(json).toHaveBeenCalledWith(Object.keys(ATTRIBUTE_LIST_ENDPOINTS["item-type"]));
        expect(getValidEndpoints).not.toHaveBeenCalled();
    });

    it("returns the weighted list unchanged when includeWeights is true", () => {
        const logSpy = jest.spyOn(console, "log").mockImplementation(() => undefined);
        (getValidEndpoints as jest.Mock).mockReturnValue([]);

        const weightedList = ATTRIBUTE_LIST_ENDPOINTS["item-type"];

        const req = {
            query: {
                attributeId: "item-type",
                includeWeights: "true",
            },
        } as never;

        const json = jest.fn();
        const status = jest.fn().mockReturnValue({ json });
        const res = { status } as never;

        handler(req, res);

        expect(logSpy).toHaveBeenCalledWith("true");
        expect(status).toHaveBeenCalledWith(200);
        expect(json).toHaveBeenCalledWith(weightedList);
        expect(getValidEndpoints).not.toHaveBeenCalled();
    });

    it("returns a 404 with valid endpoints for an invalid attributeId", () => {
        const logSpy = jest.spyOn(console, "log").mockImplementation(() => undefined);
        const validEndpoints = ["creature-type", "item-type"];
        (getValidEndpoints as jest.Mock).mockReturnValue(validEndpoints);

        const req = {
            query: {
                attributeId: "does-not-exist",
                includeWeights: "true",
            },
        } as never;

        const json = jest.fn();
        const status = jest.fn().mockReturnValue({ json });
        const res = { status } as never;

        handler(req, res);

        expect(logSpy).toHaveBeenCalledWith("true");
        expect(getValidEndpoints).toHaveBeenCalledWith(ATTRIBUTE_LIST_ENDPOINTS);
        expect(status).toHaveBeenCalledWith(404);
        expect(json).toHaveBeenCalledWith({
            message: INVALID_ENDPOINT_MESSAGE,
            validEndpoints,
        });
    });

    it("returns a 404 when attributeId is missing or not a string", () => {
        const logSpy = jest.spyOn(console, "log").mockImplementation(() => undefined);
        (getValidEndpoints as jest.Mock).mockReturnValue([]);

        const req = {
            query: {},
        } as never;

        const json = jest.fn();
        const status = jest.fn().mockReturnValue({ json });
        const res = { status } as never;

        handler(req, res);

        expect(logSpy).toHaveBeenCalledWith(undefined);
        expect(status).toHaveBeenCalledWith(404);
        expect(json).toHaveBeenCalledWith({
            message: INVALID_ENDPOINT_MESSAGE,
            validEndpoints: [],
        });
    });
});