import { useState, useEffect } from "react"
import { useAuth } from "@/contexts/AuthContext"
import { getUserHealthRecords, HealthRecord } from "@/lib/supabase"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { ScrollArea } from "@/components/ui/scroll-area"
import { 
  Heart, 
  FileText, 
  Calendar, 
  Stethoscope, 
  TrendingUp, 
  AlertCircle,
  Clock,
  User,
  Activity
} from "lucide-react"
import { format } from "date-fns"

interface UserDashboardProps {
  onClose: () => void
}

export const UserDashboard = ({ onClose }: UserDashboardProps) => {
  const { user } = useAuth()
  const [healthRecords, setHealthRecords] = useState<HealthRecord[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchHealthRecords = async () => {
      if (!user) return
      
      try {
        const { data, error } = await getUserHealthRecords(user.id)
        if (error) throw error
        setHealthRecords(data || [])
      } catch (error) {
        console.error('Error fetching health records:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchHealthRecords()
  }, [user])

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'bg-danger'
      case 'medium': return 'bg-warning'
      case 'low': return 'bg-wellness'
      default: return 'bg-muted'
    }
  }

  const recentRecords = healthRecords.slice(0, 5)
  const totalAssessments = healthRecords.length
  const highSeverityCount = healthRecords.filter(record => record.severity === 'high').length
  const consultationsNeeded = healthRecords.filter(record => 
    record.severity === 'high' || record.recommendations.toLowerCase().includes('consult')
  ).length

  if (loading) {
    return (
      <div className="min-h-screen bg-background p-6">
        <div className="max-w-7xl mx-auto">
          <div className="animate-pulse space-y-6">
            <div className="h-8 bg-muted rounded w-1/3"></div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="h-32 bg-muted rounded-lg"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20 p-6">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-foreground">
              Welcome back, {user?.user_metadata?.full_name || 'User'}
            </h1>
            <p className="text-muted-foreground mt-2">
              Your personalized health dashboard and medical records
            </p>
          </div>
          <Button variant="outline" onClick={onClose}>
            Back to Home
          </Button>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="bg-gradient-primary text-primary-foreground">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Assessments</CardTitle>
              <Activity className="h-4 w-4" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalAssessments}</div>
              <p className="text-xs text-primary-foreground/80">
                Health evaluations completed
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-wellness text-wellness-foreground">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Health Score</CardTitle>
              <Heart className="h-4 w-4" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {Math.max(85 - (highSeverityCount * 10), 50)}%
              </div>
              <p className="text-xs text-wellness-foreground/80">
                Based on recent assessments
              </p>
            </CardContent>
          </Card>

          <Card className="bg-warning text-warning-foreground">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Needs Attention</CardTitle>
              <AlertCircle className="h-4 w-4" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{highSeverityCount}</div>
              <p className="text-xs text-warning-foreground/80">
                High severity symptoms
              </p>
            </CardContent>
          </Card>

          <Card className="bg-secondary text-secondary-foreground">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Consultations Due</CardTitle>
              <Stethoscope className="h-4 w-4" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{consultationsNeeded}</div>
              <p className="text-xs text-secondary-foreground/80">
                Recommended by system
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="records">Health Records</TabsTrigger>
            <TabsTrigger value="consultations">Consultations</TabsTrigger>
            <TabsTrigger value="profile">Profile</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Recent Health Records */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="w-5 h-5" />
                    Recent Health Assessments
                  </CardTitle>
                  <CardDescription>
                    Your latest health evaluations and recommendations
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ScrollArea className="h-[400px]">
                    <div className="space-y-4">
                      {recentRecords.length > 0 ? (
                        recentRecords.map((record) => (
                          <div key={record.id} className="flex items-start space-x-4 p-4 rounded-lg bg-muted/30">
                            <div className={`w-3 h-3 rounded-full ${getSeverityColor(record.severity)} mt-2`} />
                            <div className="flex-1 space-y-2">
                              <div className="flex items-center justify-between">
                                <p className="font-medium">{record.diagnosis || 'Health Assessment'}</p>
                                <Badge variant="outline" className="text-xs">
                                  {record.severity}
                                </Badge>
                              </div>
                              <p className="text-sm text-muted-foreground">
                                Symptoms: {record.symptoms.join(', ')}
                              </p>
                              <p className="text-xs text-muted-foreground">
                                {format(new Date(record.created_at), 'MMM dd, yyyy')}
                              </p>
                            </div>
                          </div>
                        ))
                      ) : (
                        <div className="text-center py-8">
                          <FileText className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                          <p className="text-muted-foreground">No health records yet</p>
                          <p className="text-sm text-muted-foreground mt-1">
                            Start your first health assessment to see records here
                          </p>
                        </div>
                      )}
                    </div>
                  </ScrollArea>
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="w-5 h-5" />
                    Quick Actions
                  </CardTitle>
                  <CardDescription>
                    Common tasks and health management tools
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Button 
                    className="w-full justify-start bg-gradient-primary hover:bg-primary-dark"
                    onClick={() => document.getElementById('assessment')?.scrollIntoView({ behavior: 'smooth' })}
                  >
                    <Heart className="w-4 h-4 mr-2" />
                    Start New Health Assessment
                  </Button>
                  
                  <Button variant="outline" className="w-full justify-start">
                    <Stethoscope className="w-4 h-4 mr-2" />
                    Book Doctor Consultation
                  </Button>
                  
                  <Button variant="outline" className="w-full justify-start">
                    <Calendar className="w-4 h-4 mr-2" />
                    Schedule Appointment
                  </Button>
                  
                  <Button variant="outline" className="w-full justify-start">
                    <FileText className="w-4 h-4 mr-2" />
                    Upload Medical Documents
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="records" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Complete Health Records</CardTitle>
                <CardDescription>
                  Detailed view of all your health assessments and medical history
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-[600px]">
                  <div className="space-y-6">
                    {healthRecords.map((record) => (
                      <Card key={record.id} className="border-l-4 border-l-primary">
                        <CardHeader>
                          <div className="flex items-center justify-between">
                            <CardTitle className="text-lg">
                              {record.diagnosis || 'Health Assessment'}
                            </CardTitle>
                            <div className="flex items-center gap-2">
                              <Badge className={getSeverityColor(record.severity)}>
                                {record.severity} severity
                              </Badge>
                              <span className="text-sm text-muted-foreground">
                                {format(new Date(record.created_at), 'MMM dd, yyyy HH:mm')}
                              </span>
                            </div>
                          </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div>
                            <h4 className="font-medium mb-2">Symptoms</h4>
                            <div className="flex flex-wrap gap-2">
                              {record.symptoms.map((symptom, index) => (
                                <Badge key={index} variant="outline">
                                  {symptom}
                                </Badge>
                              ))}
                            </div>
                          </div>
                          
                          <Separator />
                          
                          <div>
                            <h4 className="font-medium mb-2">Recommendations</h4>
                            <p className="text-sm text-muted-foreground">
                              {record.recommendations}
                            </p>
                          </div>
                          
                          {record.medications && record.medications.length > 0 && (
                            <>
                              <Separator />
                              <div>
                                <h4 className="font-medium mb-2">Suggested Medications</h4>
                                <div className="flex flex-wrap gap-2">
                                  {record.medications.map((medication, index) => (
                                    <Badge key={index} className="bg-wellness">
                                      {medication}
                                    </Badge>
                                  ))}
                                </div>
                              </div>
                            </>
                          )}
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="consultations">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Stethoscope className="w-5 h-5" />
                  Doctor Consultations
                </CardTitle>
                <CardDescription>
                  Manage your appointments and consultation history
                </CardDescription>
              </CardHeader>
              <CardContent className="text-center py-12">
                <Stethoscope className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-medium mb-2">No Consultations Yet</h3>
                <p className="text-muted-foreground mb-4">
                  Book your first consultation with a certified healthcare professional
                </p>
                <Button className="bg-gradient-primary hover:bg-primary-dark">
                  Book Consultation
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="profile">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="w-5 h-5" />
                  User Profile
                </CardTitle>
                <CardDescription>
                  Manage your account settings and personal information
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-medium mb-2">Personal Information</h4>
                    <div className="space-y-2 text-sm">
                      <p><span className="text-muted-foreground">Name:</span> {user?.user_metadata?.full_name || 'Not provided'}</p>
                      <p><span className="text-muted-foreground">Email:</span> {user?.email}</p>
                      <p><span className="text-muted-foreground">Role:</span> {user?.user_metadata?.role || 'Patient'}</p>
                      <p><span className="text-muted-foreground">Member since:</span> {user?.created_at ? format(new Date(user.created_at), 'MMM dd, yyyy') : 'N/A'}</p>
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-medium mb-2">Account Statistics</h4>
                    <div className="space-y-2 text-sm">
                      <p><span className="text-muted-foreground">Health Assessments:</span> {totalAssessments}</p>
                      <p><span className="text-muted-foreground">Consultations:</span> 0</p>
                      <p><span className="text-muted-foreground">Last Activity:</span> Today</p>
                    </div>
                  </div>
                </div>
                
                <Separator />
                
                <div className="flex gap-4">
                  <Button variant="outline">
                    Edit Profile
                  </Button>
                  <Button variant="outline">
                    Privacy Settings
                  </Button>
                  <Button variant="outline">
                    Download Data
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}