import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, PackageCheck, ShoppingCart, Truck } from "lucide-react";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { useAuth } from "../lib/auth-context";

const statusLabel = {
  ORDER_PLACED: "Order placed",
  PROCESSING: "Processing",
  DISPATCHED: "Dispatched",
  DELIVERED: "Delivered",
};

export default function Orders() {
  const { user } = useAuth();
  const [orders] = useState(() => JSON.parse(localStorage.getItem("demoOrders") || "[]"));

  return (
    <div className="mx-auto max-w-6xl space-y-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-600">Operations</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 dark:text-white">Orders & shipments</h1>
          <p className="mt-2 text-slate-500">One place to track every order from request to delivery.</p>
        </div>
        {user?.role === "client" && (
          <Button asChild className="bg-blue-600 hover:bg-blue-700">
            <Link to="/createorder">Create an order <ArrowRight className="ml-2 h-4 w-4" /></Link>
          </Button>
        )}
      </div>

      {user?.isDemo && (
        <Card className="border-blue-200 bg-blue-50/70 dark:border-blue-900 dark:bg-blue-950/30">
          <CardContent className="flex items-center gap-3 p-4 text-sm text-blue-800 dark:text-blue-200">
            <PackageCheck className="h-5 w-5 shrink-0" aria-hidden="true" />
            Demo orders are stored locally. Place an order to see it appear here.
          </CardContent>
        </Card>
      )}

      {orders.length === 0 ? (
        <Card className="border-dashed">
          <CardContent className="flex min-h-72 flex-col items-center justify-center p-8 text-center">
            <div className="rounded-2xl bg-slate-100 p-4 dark:bg-slate-800"><ShoppingCart className="h-7 w-7 text-slate-500" /></div>
            <h2 className="mt-5 text-lg font-semibold">No orders yet</h2>
            <p className="mt-2 max-w-sm text-sm text-slate-500">Create your first order to start a traceable fulfilment timeline.</p>
            {user?.role === "client" && <Button asChild variant="outline" className="mt-5"><Link to="/createorder">Browse inventory</Link></Button>}
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 lg:grid-cols-2">
          {orders.map((order) => (
            <Card key={order.id} className="overflow-hidden">
              <CardHeader className="border-b bg-slate-50/70 dark:bg-slate-900/50">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <CardTitle className="text-base">{order.id}</CardTitle>
                    <CardDescription>{new Date(order.createdAt).toLocaleString()}</CardDescription>
                  </div>
                  <Badge variant="secondary">{statusLabel[order.deliveryStatus] || order.deliveryStatus}</Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-5 p-5">
                <div className="space-y-3">
                  {order.products.map((product) => (
                    <div key={product.id} className="flex items-center justify-between gap-3 text-sm">
                      <div><p className="font-medium">{product.name}</p><p className="text-xs text-slate-500">{product.quantity} × ₹{product.price}</p></div>
                      <span className="font-semibold">₹{product.total.toLocaleString()}</span>
                    </div>
                  ))}
                </div>
                <div className="flex items-center justify-between border-t pt-4">
                  <div className="flex items-center gap-2 text-sm text-slate-500"><Truck className="h-4 w-4" /> Awaiting dispatch</div>
                  <span className="text-lg font-bold">₹{order.total.toLocaleString()}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
