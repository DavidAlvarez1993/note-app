import React, { useState, useCallback } from "react";
// Corrected import paths to be relative
import { ActiveNotesDisplay } from "./ActiveNotesDisplay"; 
import { ArchivedNotesDisplay } from "./ArchivedNotesDisplay";
import { NoteForm } from "./NoteForm"; 
import { Card, CardHeader, CardContent, CardTitle } from "./ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "./ui/tabs"; 

export function NoteDashboard() {
  const [activeTab, setActiveTab] = useState<string>("active");
  const [refreshKey, setRefreshKey] = useState(0);

  // Callback to force the list to reload after any action (Create, Edit, Archive, Delete)
  const handleActionCompleted = useCallback(() => {
    setRefreshKey(prev => prev + 1);
  }, []);

  // Handler for note creation (calls handleActionCompleted and switches tabs if necessary)
  const handleNoteActionCompleted = () => {
    handleActionCompleted();
    if (activeTab !== "active") {
        setActiveTab("active"); // Move to the active tab after creating or editing
    }
  };

  return (
    <div className="container mx-auto p-4 sm:p-8 space-y-8 max-w-7xl">
      <h1 className="text-4xl font-extrabold tracking-tight text-center lg:text-5xl text-gray-900 dark:text-white">
        Note Manager
      </h1>

      {/* Creation Form (Always visible) */}
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="text-2xl font-semibold">Create New Note</CardTitle>
        </CardHeader>
        <CardContent>
          {/* NoteForm without initialNote prop (only creates) and using the unified callback */}
          <NoteForm onNoteCompleted={handleNoteActionCompleted} /> 
        </CardContent>
      </Card>

      {/* Tab Navigation */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <div className="flex justify-center mb-6">
            <TabsList className="grid w-full sm:w-[400px] grid-cols-2">
                <TabsTrigger value="active">Active Notes</TabsTrigger>
                <TabsTrigger value="archived">Archived Notes</TabsTrigger>
            </TabsList>
        </div>

        {/* Active Notes Content */}
        <TabsContent value="active">
          {/* The key forces a reload when refreshKey changes */}
          <ActiveNotesDisplay key={`active-${refreshKey}`} onActionCompleted={handleActionCompleted} />
        </TabsContent>

        {/* Archived Notes Content */}
        <TabsContent value="archived">
          {/* The key forces a reload when refreshKey changes */}
          <ArchivedNotesDisplay key={`archived-${refreshKey}`} onActionCompleted={handleActionCompleted} />
        </TabsContent>
      </Tabs>
    </div>
  );
}