import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Plus, User, UserCircle2 } from "lucide-react";

export default function PortalPage() {
  return (
    <div className="min-h-screen bg-blue-50/30">
      <div className="container mx-auto px-4 py-12">
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
            Family Portal
          </h1>
          <p className="mt-2 text-lg text-zinc-600">
            Manage care for your loved ones
          </p>
        </div>

        <Card className="w-full bg-white shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 border-b border-zinc-100 pb-6">
            <div className="flex flex-col gap-1">
              <CardTitle className="flex items-center gap-2 text-xl font-semibold text-zinc-900">
                <UserCircle2 className="h-5 w-5 text-zinc-500" />
                Linked Seniors
              </CardTitle>
              <p className="text-sm text-zinc-500">
                Family members you&apos;re helping care for
              </p>
            </div>
            <Button size="sm" className="bg-blue-600 text-white hover:bg-blue-700">
              <Plus className="mr-2 h-4 w-4" />
              Link Senior
            </Button>
          </CardHeader>
          <CardContent className="flex flex-col items-center justify-center py-24 text-center">
            <div className="mb-4 rounded-full bg-zinc-100 p-4">
              <User className="h-8 w-8 text-zinc-400" />
            </div>
            <p className="text-zinc-600">
              No linked seniors yet. Click &quot;Link Senior&quot; to get started.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
