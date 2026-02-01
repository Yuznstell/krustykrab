"use client";

import { useTransition } from "react";
import { authenticate } from "@/lib/actions";
import { useActionState } from "react";
import { useFormStatus } from 'react-dom';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Utensils } from 'lucide-react';

/* eslint-disable react/no-unescaped-entities */

// Helper component for pending state
function LoginButton() {
    const { pending } = useFormStatus();
    return (
        <Button className="w-full" disabled={pending}>
            {pending ? "Logging in..." : "Log in"}
        </Button>
    );
}

export default function LoginPage() {
    const [errorMessage, dispatch, isPending] = useActionState(authenticate, undefined);

    // We use a simple form action here for NextAuth v5
    // Error handling is basic for this snippet

    return (
        <div className="min-h-screen flex items-center justify-center bg-muted/20">
            <Card className="w-full max-w-sm shadow-xl border-none">
                <CardHeader className="text-center space-y-3">
                    <div className="mx-auto bg-primary/10 w-12 h-12 rounded-full flex items-center justify-center">
                        <Utensils className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle className="text-2xl font-bold">Krusty Krab POS</CardTitle>
                    <CardDescription>Enter your credentials to access the system</CardDescription>
                </CardHeader>
                <CardContent>
                    <form action={dispatch} className="space-y-4">
                        <div className="space-y-2">
                            <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70" htmlFor="username">Username</label>
                            <Input id="username" name="username" placeholder="admin" required />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70" htmlFor="password">Password</label>
                            <Input id="password" name="password" type="password" placeholder="••••••" required />
                        </div>
                        <LoginButton />
                        <div className="flex h-8 items-end space-x-1" aria-live="polite" aria-atomic="true">
                            {errorMessage && (
                                <p className="text-sm text-destructive font-medium">{errorMessage}</p>
                            )}
                        </div>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
}
