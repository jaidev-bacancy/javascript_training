type PaymentState =
    | { status: "pending" }
    | { status: "processing"; startedAt: Date }
    | { status: "completed"; transactionId: string }
    | { status: "failed"; reason: string }
    | { status: "refunded"; refundedAt: Date };


export function handlePayment(state: PaymentState): string {
    switch (state.status) {
        case "pending":
            return "Payment is pending.";

        case "processing":
            return `Processing...`;

        case "completed":
            return `Transaction completed`;

        case "failed":
            return `Transcation failed! REASON: ${state.reason}`;

        case "refunded":
            return `Transaction will be refunded at ${state.refundedAt}`;

        default: {
            // Exhaustive checking
            const _exhaustiveCheck: never = state;
            return _exhaustiveCheck;
        }
    }
}


type ApiResponse<T> =
    | {
        success: true;
        data: T;
    }
    | {
        success: false;
        error: string;
    };


function isSuccess<T>(
    response: ApiResponse<T>
): response is { success: true; data: T } {
    return response.success === true;
}