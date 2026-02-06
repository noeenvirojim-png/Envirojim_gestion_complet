import { Button } from '@/components/ui/button';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, BookOpen, Clock, FileText, Wrench } from 'lucide-react';
import { createClient } from '@/lib/supabase/server';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { getCurrentUserId } from '@/lib/auth-bridge';

async function getMachine(id: string) {
    const supabase = createClient();
    const { data, error } = await supabase
        .from('machines')
        .select(`
            *,
            documents (*)
        `)
        .eq('id', id)
        .single();
    if (error) return null;
    return data;
}

export default async function MachineDetailPage({ params }: { params: { id: string } }) {
    const userId = await getCurrentUserId();
    const machine = await getMachine(params.id);

    if (!machine) notFound();

    // Organize documents
    const manual = machine.documents?.find((d: any) => d.title.includes('Manuel')) || null;
    const otherDocs = machine.documents?.filter((d: any) => !d.title.includes('Manuel')) || [];

    return (
        <div className="space-y-8 animate-in fade-in py-6">
            <div className="flex items-center justify-between">
                <div className="space-y-1">
                    <div className="flex items-center gap-2 text-slate-500 mb-2">
                        <Link href="/dashboard/machines" className="hover:text-amber-500 transition-colors">
                            Machines
                        </Link>
                        <span>/</span>
                        <span>{machine.serial_number}</span>
                    </div>
                    <h1 className="text-3xl font-bold tracking-tight">{machine.make} {machine.model}</h1>
                    <p className="text-slate-500 font-mono uppercase text-sm">S/N: {machine.serial_number}</p>
                </div>
                <div className="flex gap-2">
                    <Link href={`/dashboard/diagnosis?machineId=${machine.id}`}>
                        <Button variant="premium" className="gap-2">
                            <Wrench className="w-4 h-4" />
                            Start Diagnosis
                        </Button>
                    </Link>
                </div>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
                {/* 1. Maintenance & Status (No TCO Graph!) */}
                <Card className="glass-card md:col-span-2">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Clock className="w-5 h-5 text-brand-primary" />
                            Maintenance Status
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-1">
                                <span className="text-sm text-slate-500">Current Hours</span>
                                <div className="text-2xl font-bold font-mono">{machine.current_hours} h</div>
                            </div>
                            <div className="space-y-1">
                                <span className="text-sm text-slate-500">Next Service</span>
                                <div className="text-2xl font-bold font-mono text-amber-500">
                                    {(Math.ceil(machine.current_hours / 250) * 250)} h
                                </div>
                            </div>
                        </div>

                        <div className="bg-slate-50 dark:bg-slate-900 rounded-lg p-4 border text-sm text-slate-600">
                            <strong>Predictive Insight:</strong> Based on the uploaded manual, the next 250h service requires changing the engine oil filter and fuel-water separator.
                        </div>
                    </CardContent>
                </Card>

                {/* 2. Documentation & AI Guide */}
                <Card className="glass-card">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <BookOpen className="w-5 h-5 text-brand-secondary" />
                            Documentation
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {/* AI Generated Guide */}
                        <div className="p-3 bg-brand-primary/10 rounded-lg border border-brand-primary/20 hover:bg-brand-primary/20 transition-colors cursor-pointer group">
                            <div className="font-semibold text-brand-primary flex items-center gap-2">
                                <FileText className="w-4 h-4" />
                                AI Start Guide
                            </div>
                            <p className="text-xs text-slate-500 mt-1">
                                Generated instructions for {machine.model} startup and daily checks.
                            </p>
                        </div>

                        {/* Official Manual */}
                        {manual ? (
                            <Link href={manual.file_url} target="_blank" className="block">
                                <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-lg border hover:border-amber-500 transition-colors group">
                                    <div className="font-medium flex items-center justify-between">
                                        <span>Official Manual</span>
                                        <span className="text-xs px-2 py-0.5 bg-slate-200 dark:bg-slate-700 rounded text-slate-500">PDF</span>
                                    </div>
                                    <p className="text-xs text-slate-400 mt-1 truncate">{manual.title}</p>
                                </div>
                            </Link>
                        ) : (
                            <div className="p-3 border border-dashed rounded-lg text-center text-xs text-slate-400">
                                No manual uploaded
                            </div>
                        )}

                        {otherDocs.length > 0 && (
                            <div className="pt-2 border-t">
                                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Other Files</span>
                                <div className="mt-2 space-y-2">
                                    {otherDocs.map((d: any) => (
                                        <Link key={d.id} href={d.file_url} target="_blank" className="flex items-center gap-2 text-sm text-blue-600 hover:underline">
                                            <FileText className="w-3 h-3" /> {d.title}
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>

            <Card className="glass-card">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Wrench className="w-5 h-5 text-slate-400" />
                        Service History
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-sm text-slate-500 italic py-4 text-center">No interventions recorded yet.</p>
                </CardContent>
            </Card>
        </div>
    );
}
