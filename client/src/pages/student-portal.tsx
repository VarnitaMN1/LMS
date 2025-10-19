import { useState } from "react";
import { Link } from "wouter";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { ThemeToggle } from "@/components/theme-toggle";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import {
  ArrowLeft,
  GraduationCap,
  Calendar,
  FileText,
  BarChart3,
  BookOpen,
  Briefcase,
  Clock,
  CheckCircle2,
  XCircle,
  AlertCircle,
} from "lucide-react";
import logoImage from "@assets/{5C0B302D-4B72-46CC-8421-4C401D725EF0}_1760797323627.png";
import { leaveTypesByRole, type LeaveApplication, type LeaveBalance, insertLeaveApplicationSchema } from "@shared/schema";
import { format } from "date-fns";

const leaveFormSchema = insertLeaveApplicationSchema.extend({
  leaveType: z.string().min(1, "Please select a leave type"),
  startDate: z.string().min(1, "Start date is required"),
  endDate: z.string().min(1, "End date is required"),
  reason: z.string().min(10, "Reason must be at least 10 characters"),
  usn: z.string().min(1, "USN is required"),
  section: z.string().min(1, "Section is required"),
});

export default function StudentPortal() {
  const [selectedTab, setSelectedTab] = useState("apply");
  const { toast } = useToast();

  const { data: applications, isLoading: applicationsLoading } = useQuery<LeaveApplication[]>({
    queryKey: ["/api/leave-applications/student"],
  });

  const { data: balances, isLoading: balancesLoading } = useQuery<LeaveBalance[]>({
    queryKey: ["/api/leave-balances/student"],
  });

  const form = useForm<z.infer<typeof leaveFormSchema>>({
    resolver: zodResolver(leaveFormSchema),
    defaultValues: {
      userId: "student-1",
      userName: "Jane Doe",
      userRole: "student",
      usn: "",
      leaveType: "",
      section: "",
      startDate: "",
      endDate: "",
      reason: "",
    },
  });

  const createApplicationMutation = useMutation({
    mutationFn: async (data: z.infer<typeof leaveFormSchema>) => {
      return await apiRequest("POST", "/api/leave-applications", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/leave-applications/student"] });
      toast({
        title: "Success!",
        description: "Your leave application has been submitted successfully.",
      });
      form.reset({
        userId: "student-1",
        userName: "Jane Doe",
        userRole: "student",
          leaveType: "",
          usn: "",
          section: "",
          startDate: "",
          endDate: "",
          reason: "",
      });
      setSelectedTab("status");
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message || "Failed to submit leave application. Please try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: z.infer<typeof leaveFormSchema>) => {
    createApplicationMutation.mutate(data);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between px-4 md:px-6">
          <div className="flex items-center gap-4">
            <Link href="/">
              <Button variant="ghost" size="icon" data-testid="button-back">
                <ArrowLeft className="h-5 w-5" />
              </Button>
            </Link>
            <div className="flex items-center gap-2">
              <img src={logoImage} alt="Sahyadri LMS logo" className="h-9 w-9 rounded-md object-cover" />
              <div>
                <h1 className="font-serif text-lg font-semibold">Sahyadri LMS</h1>
                <p className="text-xs text-muted-foreground">Student Portal</p>
                {/* student identifiers moved to the Apply form */}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Button variant="outline" size="sm" data-testid="button-profile">
              Profile
            </Button>
          </div>
        </div>
      </header>

      <div className="container px-4 md:px-6 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="font-serif text-3xl font-semibold mb-2">Welcome, Student</h2>
          <p className="text-muted-foreground">Manage your leave applications and view your balance</p>
        </div>

        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 lg:w-auto lg:inline-grid">
            <TabsTrigger value="apply" data-testid="tab-apply">
              <FileText className="h-4 w-4 mr-2" />
              Apply
            </TabsTrigger>
            <TabsTrigger value="status" data-testid="tab-status">
              <Clock className="h-4 w-4 mr-2" />
              Status
            </TabsTrigger>
            <TabsTrigger value="balance" data-testid="tab-balance">
              <BarChart3 className="h-4 w-4 mr-2" />
              Balance
            </TabsTrigger>
            <TabsTrigger value="policies" data-testid="tab-policies">
              <BookOpen className="h-4 w-4 mr-2" />
              Policies
            </TabsTrigger>
          </TabsList>

          {/* Apply Leave Tab */}
          <TabsContent value="apply" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Apply for Leave</CardTitle>
                <CardDescription>Submit a new leave application with the required details</CardDescription>
              </CardHeader>
              <CardContent>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <FormField
                        control={form.control}
                        name="leaveType"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Leave Type *</FormLabel>
                            <Select onValueChange={field.onChange} value={field.value}>
                              <FormControl>
                                <SelectTrigger data-testid="select-leave-type">
                                  <SelectValue placeholder="Select leave type" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {leaveTypesByRole.student.map((type) => (
                                  <SelectItem key={type} value={type} data-testid={`option-${type.toLowerCase().replace(/\s+/g, "-")}`}>
                                    {type}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <div className="space-y-2">
                        <Label>Duration</Label>
                        <Input type="text" placeholder="e.g., 3 days" disabled className="bg-muted" />
                        <p className="text-xs text-muted-foreground">Calculated automatically</p>
                      </div>

                      <FormField
                        control={form.control}
                        name="section"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Section *</FormLabel>
                            <FormControl>
                              <Input placeholder="e.g., SE-A" data-testid="input-section" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="usn"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>USN *</FormLabel>
                            <FormControl>
                              <Input placeholder="e.g., USN123456" data-testid="input-usn" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="startDate"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Start Date *</FormLabel>
                            <FormControl>
                              <Input type="date" data-testid="input-start-date" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="endDate"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>End Date *</FormLabel>
                            <FormControl>
                              <Input type="date" data-testid="input-end-date" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={form.control}
                      name="reason"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Reason *</FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="Please provide a brief explanation for your leave request"
                              className="min-h-32"
                              data-testid="input-reason"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <div className="flex gap-4">
                      <Button type="submit" disabled={createApplicationMutation.isPending} data-testid="button-submit-leave">
                        {createApplicationMutation.isPending ? "Submitting..." : "Submit Application"}
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => form.reset()}
                        data-testid="button-cancel"
                      >
                        Cancel
                      </Button>
                    </div>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Status Tab */}
          <TabsContent value="status" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Leave Application Status</CardTitle>
                <CardDescription>Track the status of your submitted applications</CardDescription>
              </CardHeader>
              <CardContent>
                {applicationsLoading ? (
                  <div className="space-y-4">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="h-24 bg-muted animate-pulse rounded-lg" />
                    ))}
                  </div>
                ) : applications && applications.length > 0 ? (
                  <div className="space-y-4">
                    {applications.map((app) => (
                      <div
                        key={app.id}
                        className="border rounded-lg p-4 hover-elevate transition-all"
                        data-testid={`application-${app.id}`}
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <h3 className="font-semibold">{app.leaveType}</h3>
                              <Badge
                                variant="outline"
                                className={
                                  app.status === "pending"
                                    ? "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300"
                                    : app.status === "approved"
                                    ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300"
                                    : "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300"
                                }
                              >
                                {app.status === "pending" && <AlertCircle className="h-3 w-3 mr-1" />}
                                {app.status === "approved" && <CheckCircle2 className="h-3 w-3 mr-1" />}
                                {app.status === "rejected" && <XCircle className="h-3 w-3 mr-1" />}
                                {app.status.charAt(0).toUpperCase() + app.status.slice(1)}
                              </Badge>
                            </div>
                            <div className="text-sm text-muted-foreground space-y-1">
                              <p>
                                <Calendar className="h-3 w-3 inline mr-1" />
                                {app.startDate} to {app.endDate}
                              </p>
                              <p className="line-clamp-2">{app.reason}</p>
                            </div>
                          </div>
                          <div className="text-xs text-muted-foreground">
                            {app.createdAt && format(new Date(app.createdAt), "MMM dd, yyyy")}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="font-semibold mb-2">No applications yet</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      You haven't submitted any leave applications
                    </p>
                    <Button onClick={() => setSelectedTab("apply")} data-testid="button-apply-now">
                      Apply Now
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Balance Tab */}
          <TabsContent value="balance" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              {balancesLoading ? (
                <>
                  {[1, 2, 3].map((i) => (
                    <Card key={i}>
                      <CardHeader className="space-y-3">
                        <div className="h-6 bg-muted animate-pulse rounded" />
                        <div className="h-4 bg-muted animate-pulse rounded w-3/4" />
                      </CardHeader>
                      <CardContent>
                        <div className="h-2 bg-muted animate-pulse rounded" />
                      </CardContent>
                    </Card>
                  ))}
                </>
              ) : balances && balances.length > 0 ? (
                balances.map((balance) => {
                  const percentage = (balance.availableDays / balance.totalDays) * 100;
                  return (
                    <Card key={balance.id} data-testid={`balance-${balance.leaveType.replace(/\s+/g, "-")}`}>
                      <CardHeader className="pb-3">
                        <CardTitle className="text-lg">{balance.leaveType}</CardTitle>
                        <CardDescription>
                          {balance.availableDays} of {balance.totalDays} days available
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <Progress value={percentage} className="h-2" />
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Used: {balance.usedDays} days</span>
                          <span className="font-medium text-foreground">
                            {balance.availableDays} days left
                          </span>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })
              ) : (
                <Card className="md:col-span-2">
                  <CardContent className="text-center py-12">
                    <BarChart3 className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="font-semibold mb-2">No balance information</h3>
                    <p className="text-sm text-muted-foreground">
                      Your leave balance information will appear here
                    </p>
                  </CardContent>
                </Card>
              )}
            </div>
          </TabsContent>

          {/* Policies Tab */}
          <TabsContent value="policies" className="space-y-6">
            <div className="grid gap-6">
              {leaveTypesByRole.student.map((leaveType) => (
                <Card key={leaveType}>
                  <CardHeader>
                    <CardTitle>{leaveType}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <h4 className="font-medium mb-2">Eligibility</h4>
                      <p className="text-sm text-muted-foreground">
                        {leaveType === "Medical Leave" &&
                          "All students are eligible for medical leave when unable to attend classes due to illness or medical appointments."}
                        {leaveType === "Academic Leave" &&
                          "Students can apply for academic leave to attend academic conferences, competitions, or research activities."}
                        {leaveType === "Personal Leave" &&
                          "Available for personal or family emergencies with advance notice when possible."}
                      </p>
                    </div>
                    <div>
                      <h4 className="font-medium mb-2">Semester Allocation</h4>
                      <p className="text-sm text-muted-foreground">
                        {leaveType === "Medical Leave" && "10 days per semester"}
                        {leaveType === "Academic Leave" && "7 days per semester"}
                        {leaveType === "Personal Leave" && "5 days per semester"}
                      </p>
                    </div>
                    <div>
                      <h4 className="font-medium mb-2">Documentation Required</h4>
                      <p className="text-sm text-muted-foreground">
                        {leaveType === "Medical Leave" &&
                          "Medical certificate required for leaves exceeding 2 consecutive days."}
                        {leaveType === "Academic Leave" &&
                          "Event invitation or approval from academic advisor required."}
                        {leaveType === "Personal Leave" &&
                          "Supporting documentation may be required for leaves exceeding 2 days."}
                      </p>
                    </div>
                    <div>
                      <h4 className="font-medium mb-2">Impact on Attendance</h4>
                      <p className="text-sm text-muted-foreground">
                        Approved leave applications will be marked as authorized absence and will not affect your attendance percentage. However, you are responsible for catching up on missed coursework.
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>

        {/* Quick Links */}
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          <Link href="/faculty">
            <Card className="hover-elevate active-elevate-2 cursor-pointer transition-all" data-testid="card-faculty-portal-link">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <Briefcase className="h-5 w-5 text-primary" />
                  </div>
                  <CardTitle className="text-base">Faculty Portal</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription>Switch to faculty leave management</CardDescription>
              </CardContent>
            </Card>
          </Link>

          <Card className="hover-elevate active-elevate-2 cursor-pointer transition-all" data-testid="card-help">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <BookOpen className="h-5 w-5 text-primary" />
                </div>
                <CardTitle className="text-base">Help Center</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <CardDescription>Get assistance with your queries</CardDescription>
            </CardContent>
          </Card>

          <Card className="hover-elevate active-elevate-2 cursor-pointer transition-all" data-testid="card-contact">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <FileText className="h-5 w-5 text-primary" />
                </div>
                <CardTitle className="text-base">Contact Support</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <CardDescription>Reach out for academic support</CardDescription>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
