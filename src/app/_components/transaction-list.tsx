"use client";

import { useState } from "react";
import { Button } from "~/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "~/components/ui/card";
import { Skeleton } from "~/components/ui/skeleton";
import { cn } from "~/lib/utils";
import { api } from "~/trpc/react";
import TransactionDetails from "./transaction-details";

const DEFAULT_PUBKEY =
  "GCMTJCWDCE6AVBJMFCYIIPSLISCOTG3W62MMYKQOWBC2M4SJ65DEMUYK";

const demoData = {
  id: "5af4784465b87aaa6b203fe5fef5aea7c8ac093b4ec3c0971ad9bcefdeb0027d",
  hash: "5af4784465b87aaa6b203fe5fef5aea7c8ac093b4ec3c0971ad9bcefdeb0027d",
  timestamp: "2026-01-11T13:01:11Z",
  sourceAccount: "GCALRLK455MGDQUP3CSDGETYVDTT5YZRQSBKHDFKK67ANDLQ7RCJDA32",
  operationCount: 100,
  successful: true,
  ledger: 60719313,
  memo: "claim your PRM airdrop",
  memoType: "text",
  feeCharged: "10000",
};

export function TransactionList() {
  const [pubKeyInput, setPubKeyInput] = useState(DEFAULT_PUBKEY);
  const [connectedPubKey, setConnectedPubKey] = useState<string | null>(null);
  const [open, setOpen] = useState<{ open: boolean; data: any }>({
    open: false,
    data: null,
  });

  const total = 200;
  const [limit] = useState(10);
  const [page, setPage] = useState(1);

  const { data, isLoading, error } = api.transaction.getAll.useQuery(
    { publicKey: connectedPubKey!, page, limit },
    { enabled: !!connectedPubKey },
  );
  
  const { data: accountData, isLoading: isLoadingAccount } =
    api.transaction.getAcc.useQuery(
      { publicKey: connectedPubKey! },
      { enabled: !!connectedPubKey },
    );

  const handleConnect = () => {
    if (pubKeyInput.trim()) {
      setConnectedPubKey(pubKeyInput.trim());
    }
  };

  return (
    <div className="space-y-6">
      <TransactionDetails
        data={open.data}
        open={open.open}
        setOpen={(open) => setOpen({ open, data: null })}
      />
      <div className="space-y-4">
        <h1 className="text-3xl font-bold">Stellar Transaction History</h1>

        <div className="flex gap-2">
          <input
            type="text"
            value={pubKeyInput}
            onChange={(e) => setPubKeyInput(e.target.value)}
            placeholder="Enter Stellar public key"
            className="border-input bg-background ring-offset-background placeholder:text-muted-foreground focus-visible:ring-ring flex-1 rounded-md border px-3 py-2 text-sm focus-visible:ring-2 focus-visible:outline-none"
          />
          <button
            onClick={handleConnect}
            className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-md px-4 py-2 text-sm font-medium"
          >
            Connect
          </button>
        </div>
      </div>

      {!connectedPubKey && (
        <div className="text-muted-foreground py-12 text-center">
          Enter a Stellar public key and click Connect to view transaction
          history
        </div>
      )}

      {connectedPubKey &&
        isLoading &&
        Array.from({ length: 10 }).map((_, idx) => (
          <div
            key={idx}
            className="animate-pulse space-y-2 rounded-md border border-gray-100 bg-gray-50 p-4"
          >
            <Skeleton className="h-4 w-full" />
            <div className="flex items-center justify-between">
              <Skeleton className="h-4 w-1/4" />
              <Skeleton className="h-4 w-1/3" />
            </div>
            <div className="flex items-center justify-between">
              <Skeleton className="h-4 w-1/4" />
              <Skeleton className="h-4 w-1/3" />
            </div>
            <div className="flex items-center justify-between">
              <Skeleton className="h-4 w-1/4" />
              <Skeleton className="h-4 w-1/3" />
            </div>
            <div className="flex items-center justify-between">
              <Skeleton className="h-4 w-1/4" />
              <Skeleton className="h-4 w-1/3" />
            </div>
          </div>
        ))}

      {connectedPubKey && error && (
        <div className="text-destructive py-12 text-center">
          Error loading transactions: {error.message}
        </div>
      )}

      {connectedPubKey && data?.transactions && (
        <>
          <div className="bg-card space-y-2 rounded-lg border p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm">Account</p>
                <p className="font-mono text-sm">
                  {connectedPubKey.slice(0, 8)}...{connectedPubKey.slice(-8)}
                </p>
              </div>
              <div className="text-right">
                <p className="text-muted-foreground text-sm">XLM Balance</p>
                {isLoadingAccount ? (
                  <p className="text-2xl font-bold">Loading...</p>
                ) : (
                  <p className="text-2xl font-bold">
                    {accountData?.balances.find(
                      (balance) => balance.asset_type === "native",
                    )?.balance || "0"}{" "}
                    XLM
                  </p>
                )}
              </div>
            </div>
          </div>

          <p className="text-muted-foreground">
            Showing {data.transactions.length} transactions
          </p>

          <div className="grid gap-4">
            {data.transactions.map((tx) => (
              <Card
                key={tx.id}
                onClick={() => setOpen({ open: true, data: tx })}
                className="cursor-pointer transition-shadow hover:shadow-md"
              >
                <CardHeader>
                  <CardTitle className="w-full truncate font-mono text-sm">
                    {tx.hash}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Operations:</span>
                      <span className="font-semibold">{tx.operationCount}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Time:</span>
                      <span className="text-sm">{tx.timestamp}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Fee:</span>
                      <span className="text-sm">
                        {Number(tx.feeCharged) / 10000000} XLM
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Status:</span>
                      <span
                        className={`text-xs font-medium ${tx.successful ? "text-green-600" : "text-red-600"}`}
                      >
                        {tx.successful ? "✓ Success" : "✗ Failed"}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Memo:</span>
                      <span className={`font-medium} text-xs`}>{tx?.memo}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </>
      )}
      <div className="flex justify-center gap-2">
        <Button
          disabled={page === 1}
          onClick={() => {
            setPage((prev) => Math.max(prev - 1, 1));
          }}
          variant="outline"
          className="cursor-pointer"
        >
          Prev
        </Button>
        {Array.from({ length: Math.ceil(total / 10) }).map((_, idx) => (
          <Button
            key={idx}
            variant="outline"
            onClick={() => {
              setPage(idx + 1);
            }}
            className={cn(
              "cursor-pointer",
              page === idx + 1 &&
                "bg-primary text-primary-foreground hover:bg-primary hover:text-white",
            )}
          >
            {idx + 1}
          </Button>
        ))}
        <Button
          onClick={() => {
            setPage((prev) => Math.min(prev + 1, Math.ceil(total / 10)));
          }}
          variant="outline"
          className="cursor-pointer"
        >
          Next
        </Button>
      </div>
    </div>
  );
}
