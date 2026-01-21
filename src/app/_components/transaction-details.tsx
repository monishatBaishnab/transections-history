/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
'use client";';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "~/components/ui/dialog";
import { api } from "~/trpc/react";

const TransactionDetails = ({
  open,
  setOpen,
  data,
}: {
  open: boolean;
  setOpen: (value: boolean) => void;
  data: any;
}) => {
  const id = data?.id;
  const demo = data ?? {};
  const { data: records, isLoading: isRecordsLoading } =
    api.transaction.getById.useQuery({ id: id! }, { enabled: !!id });

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Transaction Details</DialogTitle>
          <DialogDescription>
            Details of the selected transaction will appear here.
          </DialogDescription>
        </DialogHeader>

        <span className="-mb-4 block text-sm">Hash:</span>
        <h6 className="w-full truncate font-mono text-sm">{demo.hash}</h6>
        <span className="-mb-4 block text-sm">Source Account:</span>
        <h6 className="w-full truncate font-mono text-sm">
          {demo.sourceAccount}
        </h6>
        <div className="grid gap-2 md:grid-cols-2">
          <div className="flex flex-col gap-1">
            <span className="text-sm text-gray-500">Operations:</span>
            <span className="text-base font-semibold text-gray-800">
              {demo.operationCount}
            </span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-sm text-gray-500">Time:</span>
            <span className="text-base font-semibold text-gray-800">
              {demo.timestamp}
            </span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-sm text-gray-500">Fee:</span>
            <span className="text-base font-semibold text-gray-800">
              {Number(demo.feeCharged) / 10000000} XLM
            </span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-sm">Status:</span>
            <span
              className={`text-xs font-medium ${demo.successful ? "text-green-600" : "text-red-600"}`}
            >
              {demo.successful ? "✓ Success" : "✗ Failed"}
            </span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-sm text-gray-500">Memo:</span>
            <span className={`text-base font-semibold text-gray-800`}>
              {demo.memo}
            </span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-sm text-gray-500">Operation Count:</span>
            <span className={`text-base font-semibold text-gray-800`}>
              {demo.operationCount}
            </span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-sm text-gray-500">Ledger Number:</span>
            <span className={`text-base font-semibold text-gray-800`}>
              {demo.ledger}
            </span>
          </div>
        </div>

        <h4 className="tex-lg -my-2 font-semibold text-gray-800">Records</h4>
        <div className="h-[300px] space-y-3 overflow-y-auto">
          {isRecordsLoading ? (
            <p>Loading records...</p>
          ) : records && records.length > 0 ? (
            records.map((childData: any, idx: number) => (
              <div
                key={idx}
                className="mt-4 space-y-2 rounded border border-gray-200 bg-gray-50 p-3"
              >
                <div className="flex flex-col gap-1">
                  <span className="text-sm text-gray-500">Source Account:</span>
                  <span className="w-full truncate text-base font-semibold text-gray-800">
                    {childData.source_account}
                  </span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-sm text-gray-500">From:</span>
                  <span className="w-full truncate text-base font-semibold text-gray-800">
                    {childData.from}
                  </span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-sm text-gray-500">To:</span>
                  <span className="w-full truncate text-base font-semibold text-gray-800">
                    {childData.to}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="flex flex-col gap-1">
                    <span className="text-sm text-gray-500">Type:</span>
                    <span className="w-full truncate text-base font-semibold text-gray-800">
                      {childData.type}
                    </span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-sm text-gray-500">Amount:</span>
                    <span className="w-full truncate text-base font-semibold text-gray-800">
                      {childData.amount}
                    </span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-sm text-gray-500">Asset Type:</span>
                    <span className="w-full truncate text-base font-semibold text-gray-800">
                      {childData.asset_type}
                    </span>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p>No records found for this transaction .</p>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default TransactionDetails;
