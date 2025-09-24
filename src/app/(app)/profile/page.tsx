import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { mockReports, mockUser } from "@/lib/mock-data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { ReportHistoryChart } from "@/components/profile/report-history-chart";

export default function ProfilePage() {
    const userAvatar = PlaceHolderImages.find(img => img.id === 'user-avatar');

    const getStatusBadgeVariant = (status: string) => {
        switch(status) {
            case 'Approved': return 'default';
            case 'Pending': return 'secondary';
            case 'Rejected': return 'destructive';
            default: return 'outline';
        }
    }

    return (
        <div className="space-y-8">
            <div className="flex flex-col sm:flex-row items-center gap-6">
                <Avatar className="h-24 w-24">
                    {userAvatar && <AvatarImage src={userAvatar.imageUrl} alt={mockUser.name} data-ai-hint={userAvatar.imageHint}/>}
                    <AvatarFallback className="text-3xl">{mockUser.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                    <h1 className="text-3xl font-headline font-bold">{mockUser.name}</h1>
                    <p className="text-muted-foreground">{mockUser.email}</p>
                    <div className="flex items-center gap-4 mt-2">
                        <Badge variant="outline">Level {mockUser.level}</Badge>
                        <Badge variant="outline">{mockUser.xp} XP</Badge>
                        <Badge variant="outline">{mockUser.coins} Coins</Badge>
                    </div>
                </div>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                    <Card>
                        <CardHeader>
                            <CardTitle className="font-headline">My Reports</CardTitle>
                            <CardDescription>Here is a history of the errors you have reported.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Type</TableHead>
                                        <TableHead>Content</TableHead>
                                        <TableHead>Reason</TableHead>
                                        <TableHead>Date</TableHead>
                                        <TableHead className="text-right">Status</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {mockReports.map(report => (
                                        <TableRow key={report.id}>
                                            <TableCell>{report.type}</TableCell>
                                            <TableCell className="font-medium truncate max-w-xs">{report.itemContent}</TableCell>
                                            <TableCell>{report.reason}</TableCell>
                                            <TableCell>{report.date}</TableCell>
                                            <TableCell className="text-right">
                                                <Badge variant={getStatusBadgeVariant(report.status)}>{report.status}</Badge>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </CardContent>
                    </Card>
                </div>
                <div className="space-y-6">
                     <Card>
                        <CardHeader>
                            <CardTitle className="font-headline">Report Summary</CardTitle>
                             <CardDescription>Your report statistics.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <ReportHistoryChart />
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}
