import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { 
  GraduationCap, 
  Calculator, 
  Book, 
  Plus, 
  RefreshCw, 
  Trophy, 
  TrendingUp, 
  BarChart3, 
  Calendar, 
  Medal, 
  Info,
  BookOpen,
  List,
  Bookmark,
  Star,
  Award,
  Target,
  Zap,
  Crown,
  Gem,
  Sparkles,
  CheckCircle,
  Circle,
  Flame
} from "lucide-react";

interface Subject {
  credits: number;
  gradePoint: number;
}

interface SGPAResult {
  sgpa: number;
  totalCredits: number;
  totalPoints: number;
  gradeCategory: string;
  performanceMessage: string;
}

interface CGPAResult {
  cgpa: number;
  totalSemesters: number;
  averageSGPA: number;
  overallGrade: string;
}

interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: any;
  unlocked: boolean;
  condition: (sgpa: number, subjects: Subject[]) => boolean;
}

export default function Home() {
  const [subjectCount, setSubjectCount] = useState<number>(0);
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [showSubjects, setShowSubjects] = useState(false);
  const [sgpaResult, setSgpaResult] = useState<SGPAResult | null>(null);
  const [semesterCount, setSemesterCount] = useState<number>(0);
  const [semesterSGPAs, setSemesterSGPAs] = useState<number[]>([]);
  const [showSemesters, setShowSemesters] = useState(false);
  const [cgpaResult, setCgpaResult] = useState<CGPAResult | null>(null);
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [unlockedAchievements, setUnlockedAchievements] = useState<string[]>([]);
  const { toast } = useToast();

  // Define achievements
  const achievementDefinitions: Achievement[] = [
    {
      id: "perfect_score",
      title: "Perfect Scholar",
      description: "Achieve SGPA of 10.0",
      icon: Crown,
      unlocked: false,
      condition: (sgpa: number) => sgpa === 10.0
    },
    {
      id: "excellence",
      title: "Excellence Award",
      description: "Achieve SGPA above 9.0",
      icon: Trophy,
      unlocked: false,
      condition: (sgpa: number) => sgpa >= 9.0
    },
    {
      id: "first_class",
      title: "First Class Hero",
      description: "Achieve SGPA above 8.0",
      icon: Medal,
      unlocked: false,
      condition: (sgpa: number) => sgpa >= 8.0
    },
    {
      id: "high_achiever",
      title: "High Achiever",
      description: "Score 10 in any subject",
      icon: Star,
      unlocked: false,
      condition: (sgpa: number, subjects: Subject[]) => subjects.some(s => s.gradePoint === 10)
    },
    {
      id: "consistent",
      title: "Consistent Performer",
      description: "Score 8+ in all subjects",
      icon: Target,
      unlocked: false,
      condition: (sgpa: number, subjects: Subject[]) => subjects.length > 0 && subjects.every(s => s.gradePoint >= 8)
    },
    {
      id: "heavy_load",
      title: "Heavy Load Master",
      description: "Complete 6+ subjects in one semester",
      icon: Zap,
      unlocked: false,
      condition: (sgpa: number, subjects: Subject[]) => subjects.length >= 6
    }
  ];

  const getGradeCategory = (sgpa: number): string => {
    if (sgpa >= 9.0) return "Outstanding";
    if (sgpa >= 8.0) return "First Class";
    if (sgpa >= 7.0) return "Second Class";
    if (sgpa >= 6.0) return "Pass Class";
    return "Below Pass";
  };

  const getPerformanceMessage = (sgpa: number): string => {
    if (sgpa >= 9.0) return "Outstanding performance! You're among the top performers.";
    if (sgpa >= 8.0) return "Excellent performance! Keep it up.";
    if (sgpa >= 7.0) return "Good performance! There's room for improvement.";
    if (sgpa >= 6.0) return "Average performance. Consider studying harder.";
    return "Below average. Significant improvement needed.";
  };

  const getOverallGrade = (cgpa: number): string => {
    if (cgpa >= 9.0) return "A+";
    if (cgpa >= 8.0) return "A";
    if (cgpa >= 7.0) return "B";
    if (cgpa >= 6.0) return "C";
    return "D";
  };

  const checkAchievements = (sgpa: number, subjects: Subject[]) => {
    const newUnlocked: string[] = [];
    
    achievementDefinitions.forEach(achievement => {
      if (!unlockedAchievements.includes(achievement.id) && achievement.condition(sgpa, subjects)) {
        newUnlocked.push(achievement.id);
        toast({
          title: "🏆 Achievement Unlocked!",
          description: `${achievement.title}: ${achievement.description}`,
          duration: 5000,
        });
      }
    });

    if (newUnlocked.length > 0) {
      setUnlockedAchievements(prev => [...prev, ...newUnlocked]);
    }
  };

  const getProgressPercentage = () => {
    const completed = subjects.filter(s => s.credits > 0 && s.gradePoint > 0).length;
    return subjects.length > 0 ? (completed / subjects.length) * 100 : 0;
  };

  const getStreakBonus = (sgpa: number): number => {
    if (sgpa >= 9.0) return 3;
    if (sgpa >= 8.0) return 2;
    if (sgpa >= 7.0) return 1;
    return 0;
  };

  const generateSubjects = () => {
    if (subjectCount < 1 || subjectCount > 20) {
      toast({
        title: "Invalid Input",
        description: "Please enter a number between 1 and 20.",
        variant: "destructive",
      });
      return;
    }

    const newSubjects = Array(subjectCount).fill(null).map(() => ({
      credits: 0,
      gradePoint: 0,
    }));
    setSubjects(newSubjects);
    setShowSubjects(true);
    setSgpaResult(null);
  };

  const updateSubject = (index: number, field: 'credits' | 'gradePoint', value: number) => {
    setSubjects(prevSubjects => {
      const updatedSubjects = prevSubjects.map((subject, i) => {
        if (i === index) {
          return {
            ...subject,
            [field]: value
          };
        }
        return subject;
      });
      return updatedSubjects;
    });
  };

  const calculateSGPA = () => {
    const validSubjects = subjects.filter(s => s.credits > 0 && s.gradePoint >= 0 && s.gradePoint <= 10);
    
    if (validSubjects.length === 0) {
      toast({
        title: "Invalid Input",
        description: "Please enter valid credits and grade points for at least one subject.",
        variant: "destructive",
      });
      return;
    }

    // Use more precise calculation to avoid floating point errors
    const totalCredits = validSubjects.reduce((sum, s) => sum + Number(s.credits), 0);
    const totalPoints = validSubjects.reduce((sum, s) => sum + (Number(s.credits) * Number(s.gradePoint)), 0);
    
    // Calculate SGPA with high precision then round properly
    const sgpaExact = totalPoints / totalCredits;
    const sgpaRounded = Math.round(sgpaExact * 100) / 100; // More accurate rounding

    const result: SGPAResult = {
      sgpa: sgpaRounded,
      totalCredits,
      totalPoints: Math.round(totalPoints * 100) / 100, // Round total points too
      gradeCategory: getGradeCategory(sgpaRounded),
      performanceMessage: getPerformanceMessage(sgpaRounded),
    };

    setSgpaResult(result);
    
    // Check for achievements
    checkAchievements(sgpaRounded, validSubjects);
    
    const streakBonus = getStreakBonus(sgpaRounded);
    if (streakBonus > 0) {
      toast({
        title: `🔥 ${streakBonus}x Streak Bonus!`,
        description: `SGPA: ${result.sgpa} - Amazing performance!`,
      });
    } else {
      toast({
        title: "SGPA Calculated",
        description: `Your SGPA is ${result.sgpa}`,
      });
    }
  };

  const resetCalculator = () => {
    setSubjectCount(0);
    setSubjects([]);
    setShowSubjects(false);
    setSgpaResult(null);
    setSemesterCount(0);
    setSemesterSGPAs([]);
    setShowSemesters(false);
    setCgpaResult(null);
  };

  const generateSemesters = () => {
    if (semesterCount < 1 || semesterCount > 12) {
      toast({
        title: "Invalid Input",
        description: "Please enter a number between 1 and 12.",
        variant: "destructive",
      });
      return;
    }

    const newSGPAs = Array(semesterCount).fill(0);
    setSemesterSGPAs(newSGPAs);
    setShowSemesters(true);
    setCgpaResult(null);
  };

  const updateSemesterSGPA = (index: number, value: number) => {
    const updatedSGPAs = [...semesterSGPAs];
    updatedSGPAs[index] = value;
    setSemesterSGPAs(updatedSGPAs);
  };

  const calculateCGPA = () => {
    const validSGPAs = semesterSGPAs.filter(sgpa => sgpa > 0 && sgpa <= 10);
    
    if (validSGPAs.length === 0) {
      toast({
        title: "Invalid Input",
        description: "Please enter valid SGPA values for at least one semester.",
        variant: "destructive",
      });
      return;
    }

    // Use more precise calculation to avoid floating point errors
    const totalSGPA = validSGPAs.reduce((sum, sgpa) => sum + Number(sgpa), 0);
    const cgpaExact = totalSGPA / validSGPAs.length;
    const cgpaRounded = Math.round(cgpaExact * 100) / 100; // More accurate rounding

    const result: CGPAResult = {
      cgpa: cgpaRounded,
      totalSemesters: validSGPAs.length,
      averageSGPA: cgpaRounded,
      overallGrade: getOverallGrade(cgpaRounded),
    };

    setCgpaResult(result);
    toast({
      title: "CGPA Calculated",
      description: `Your CGPA is ${result.cgpa}`,
    });
  };

  const addCurrentSGPA = () => {
    if (!sgpaResult) {
      toast({
        title: "No SGPA Available",
        description: "Please calculate SGPA first.",
        variant: "destructive",
      });
      return;
    }

    if (semesterSGPAs.length === 0) {
      toast({
        title: "No Semesters Added",
        description: "Please generate semester inputs first.",
        variant: "destructive",
      });
      return;
    }

    const emptySemesterIndex = semesterSGPAs.findIndex(sgpa => sgpa === 0);
    if (emptySemesterIndex !== -1) {
      updateSemesterSGPA(emptySemesterIndex, sgpaResult.sgpa);
      toast({
        title: "SGPA Added",
        description: `Current SGPA (${sgpaResult.sgpa}) added to semester ${emptySemesterIndex + 1}`,
      });
    } else {
      toast({
        title: "All Semesters Filled",
        description: "All semester slots are already filled.",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="gradient-bg min-h-screen">
      {/* Header */}
      <header className="py-8 fade-in" data-testid="header">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center mb-4">
            <GraduationCap className="text-primary text-4xl mr-3" />
            <h1 className="text-4xl lg:text-5xl font-bold text-foreground">
              SGPA & CGPA Calculator
            </h1>
          </div>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Calculate your Semester Grade Point Average and Cumulative Grade Point Average with ease. 
            Perfect for students tracking their academic performance.
          </p>
        </div>
      </header>

      <div className="container mx-auto px-4 pb-12">
        <div className="max-w-4xl mx-auto">
          
          {/* Main Calculator Card */}
          <Card className="card-shadow p-8 mb-8 slide-up" data-testid="main-calculator-card">
            <CardContent className="p-0">
              <div className="flex items-center mb-6">
                <Calculator className="text-primary text-2xl mr-3" />
                <h2 className="text-2xl font-semibold text-card-foreground">SGPA Calculator</h2>
              </div>

              {/* Subject Count Form */}
              <div className="mb-8" data-testid="subject-count-section">
                <Label className="block text-card-foreground font-medium mb-3">
                  <Book className="inline mr-2" />
                  Number of Subjects
                </Label>
                <div className="flex gap-4 items-end">
                  <div className="flex-1">
                    <Input 
                      type="number" 
                      min="1" 
                      max="20" 
                      placeholder="Enter number of subjects (1-20)"
                      value={subjectCount || ''}
                      onChange={(e) => setSubjectCount(parseInt(e.target.value) || 0)}
                      data-testid="input-subject-count"
                    />
                  </div>
                  <Button 
                    onClick={generateSubjects}
                    className="btn-hover transition-all"
                    data-testid="button-generate-subjects"
                  >
                    <Plus className="mr-2 h-4 w-4" />
                    Generate
                  </Button>
                </div>
                <p className="text-muted-foreground text-sm mt-2">
                  <Info className="inline mr-1 h-4 w-4" />
                  Enter the number of subjects for this semester
                </p>
              </div>

              {/* Subjects Input Section */}
              {showSubjects && (
                <div className="slide-up" data-testid="subjects-section">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-semibold text-card-foreground">
                      <List className="inline mr-2" />
                      Enter Subject Details
                    </h3>
                    <div className="flex items-center gap-3">
                      <div className="text-sm text-muted-foreground">
                        {subjects.filter(s => s.credits > 0 && s.gradePoint > 0).length} / {subjects.length} completed
                      </div>
                      <div className="flex items-center gap-1">
                        <Flame className="h-4 w-4 text-orange-500" />
                        <span className="text-sm font-medium text-orange-500">
                          {Math.round(getProgressPercentage())}%
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="mb-6">
                    <div className="w-full bg-muted/30 rounded-full h-3 overflow-hidden">
                      <div 
                        className="bg-gradient-to-r from-secondary to-accent h-3 rounded-full transition-all duration-500 ease-out"
                        style={{ width: `${getProgressPercentage()}%` }}
                      />
                    </div>
                    <div className="flex justify-between text-xs text-muted-foreground mt-1">
                      <span>Start your journey</span>
                      <span>Complete all subjects</span>
                    </div>
                  </div>

                  <div className="grid gap-4" data-testid="subjects-list">
                    {subjects.map((subject, index) => {
                      const isCompleted = subject.credits > 0 && subject.gradePoint > 0;
                      const isExcellent = subject.gradePoint >= 9;
                      const isGood = subject.gradePoint >= 7;
                      
                      return (
                        <div key={index} className={`p-4 rounded-lg border transition-all duration-300 ${
                          isCompleted 
                            ? isExcellent 
                              ? 'bg-gradient-to-r from-yellow-50 to-amber-50 border-yellow-200 dark:from-yellow-900/20 dark:to-amber-900/20 dark:border-yellow-800' 
                              : isGood 
                                ? 'bg-gradient-to-r from-green-50 to-emerald-50 border-green-200 dark:from-green-900/20 dark:to-emerald-900/20 dark:border-green-800'
                                : 'bg-gradient-to-r from-blue-50 to-cyan-50 border-blue-200 dark:from-blue-900/20 dark:to-cyan-900/20 dark:border-blue-800'
                            : 'bg-muted/20 border-border'
                        }`} data-testid={`subject-card-${index}`}>
                        <div className="flex items-center justify-between mb-3">
                          <h4 className="font-medium text-card-foreground flex items-center">
                            <BookOpen className="inline mr-2 h-4 w-4" />
                            Subject {index + 1}
                            {isCompleted && (
                              <div className="ml-2 flex items-center">
                                {isExcellent && <Crown className="h-4 w-4 text-yellow-500 ml-1" />}
                                {isGood && !isExcellent && <Star className="h-4 w-4 text-green-500 ml-1" />}
                                <CheckCircle className="h-4 w-4 text-green-500 ml-1" />
                              </div>
                            )}
                            {!isCompleted && <Circle className="h-4 w-4 text-muted-foreground ml-2" />}
                          </h4>
                          <div className="flex items-center gap-2">
                            {isExcellent && (
                              <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded dark:bg-yellow-900 dark:text-yellow-200">
                                🏆 Excellence
                              </span>
                            )}
                            {isGood && !isExcellent && (
                              <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded dark:bg-green-900 dark:text-green-200">
                                ⭐ Good
                              </span>
                            )}
                            <span className={`text-xs px-2 py-1 rounded ${
                              isCompleted ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' : 'bg-accent/20 text-accent'
                            }`}>
                              {isCompleted ? 'Completed' : 'Required'}
                            </span>
                          </div>
                        </div>
                        <div className="grid md:grid-cols-2 gap-4">
                          <div>
                            <Label className="block text-sm font-medium text-card-foreground mb-2">
                              Credits
                            </Label>
                            <Input 
                              type="number" 
                              min="0" 
                              max="10" 
                              placeholder="e.g., 4"
                              value={subject.credits === 0 ? '' : subject.credits}
                              onChange={(e) => {
                                const value = e.target.value;
                                updateSubject(index, 'credits', value === '' ? 0 : parseInt(value, 10));
                              }}
                              data-testid={`input-credits-${index}`}
                            />
                          </div>
                          <div>
                            <Label className="block text-sm font-medium text-card-foreground mb-2">
                              Grade Point (0-10)
                            </Label>
                            <Input 
                              type="number" 
                              min="0" 
                              max="10" 
                              step="1" 
                              placeholder="e.g., 8"
                              value={subject.gradePoint === 0 ? '' : subject.gradePoint}
                              onChange={(e) => {
                                const value = e.target.value;
                                updateSubject(index, 'gradePoint', value === '' ? 0 : parseInt(value, 10));
                              }}
                              data-testid={`input-grade-point-${index}`}
                            />
                          </div>
                        </div>
                      </div>
                      );
                    })}
                  </div>

                  <div className="mt-6 flex gap-4">
                    <Button 
                      onClick={calculateSGPA}
                      className="flex-1 bg-secondary hover:bg-secondary/90 text-secondary-foreground btn-hover transition-all"
                      data-testid="button-calculate-sgpa"
                    >
                      <Calculator className="mr-2 h-4 w-4" />
                      Calculate SGPA
                    </Button>
                    <Button 
                      onClick={resetCalculator}
                      variant="outline"
                      className="btn-hover transition-all"
                      data-testid="button-reset-form"
                    >
                      <RefreshCw className="mr-2 h-4 w-4" />
                      Reset
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Results Section */}
          {sgpaResult && (
            <div className="grid md:grid-cols-2 gap-6 mb-8 slide-up" data-testid="results-section">
              {/* SGPA Result Card */}
              <Card className="card-shadow result-highlight" data-testid="sgpa-result-card">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-secondary/20 rounded-full flex items-center justify-center mr-4">
                      <Trophy className="text-secondary text-xl" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-card-foreground">SGPA Result</h3>
                      <p className="text-muted-foreground text-sm">This Semester</p>
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-4xl font-bold text-secondary mb-2" data-testid="text-calculated-sgpa">
                      {sgpaResult.sgpa}
                    </div>
                    <p className="text-muted-foreground text-sm">
                      Total Credits: <span data-testid="text-total-credits">{sgpaResult.totalCredits}</span> | 
                      Total Points: <span data-testid="text-total-points">{sgpaResult.totalPoints}</span>
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Performance Indicator */}
              <Card className="card-shadow" data-testid="performance-indicator-card">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center mr-4">
                      <TrendingUp className="text-accent text-xl" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-card-foreground">Performance</h3>
                      <p className="text-muted-foreground text-sm">Grade Analysis</p>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-card-foreground">Grade:</span>
                      <span className="font-semibold text-secondary" data-testid="text-grade-category">{sgpaResult.gradeCategory}</span>
                    </div>
                    <div className="w-full bg-muted/30 rounded-full h-2">
                      <div 
                        className="bg-secondary h-2 rounded-full transition-all duration-1000" 
                        style={{ width: `${(sgpaResult.sgpa / 10) * 100}%` }}
                        data-testid="progress-performance"
                      ></div>
                    </div>
                    <p className="text-muted-foreground text-xs">
                      <span data-testid="text-performance-message">{sgpaResult.performanceMessage}</span>
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* CGPA Calculator Section */}
          <Card className="card-shadow p-8" data-testid="cgpa-calculator-card">
            <CardContent className="p-0">
              <div className="flex items-center mb-6">
                <BarChart3 className="text-accent text-2xl mr-3" />
                <div>
                  <h2 className="text-2xl font-semibold text-card-foreground">CGPA Calculator</h2>
                  <p className="text-muted-foreground text-sm">Calculate cumulative GPA across multiple semesters</p>
                </div>
              </div>

              {/* Semester Count Input */}
              <div className="mb-6" data-testid="semester-count-section">
                <Label className="block text-card-foreground font-medium mb-3">
                  <Calendar className="inline mr-2" />
                  Number of Semesters
                </Label>
                <div className="flex gap-4 items-end">
                  <div className="flex-1">
                    <Input 
                      type="number" 
                      min="1" 
                      max="12" 
                      placeholder="Enter number of completed semesters"
                      value={semesterCount || ''}
                      onChange={(e) => setSemesterCount(parseInt(e.target.value) || 0)}
                      data-testid="input-semester-count"
                    />
                  </div>
                  <Button 
                    onClick={generateSemesters}
                    className="bg-accent hover:bg-accent/90 text-accent-foreground btn-hover transition-all"
                    data-testid="button-generate-semesters"
                  >
                    <Plus className="mr-2 h-4 w-4" />
                    Add Semesters
                  </Button>
                </div>
              </div>

              {/* Semester Inputs */}
              {showSemesters && (
                <div className="slide-up" data-testid="semester-inputs-section">
                  <h3 className="text-lg font-semibold text-card-foreground mb-4">
                    <List className="inline mr-2" />
                    Enter SGPA for Each Semester
                  </h3>
                  
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6" data-testid="semesters-list">
                    {semesterSGPAs.map((sgpa, index) => (
                      <div key={index} className="bg-muted/10 p-4 rounded-lg border border-border" data-testid={`semester-card-${index}`}>
                        <Label className="block text-sm font-medium text-card-foreground mb-2">
                          <Bookmark className="inline mr-1 h-4 w-4" />
                          Semester {index + 1}
                        </Label>
                        <Input 
                          type="number" 
                          min="0" 
                          max="10" 
                          step="0.01" 
                          placeholder="e.g., 8.25"
                          value={sgpa || ''}
                          onChange={(e) => updateSemesterSGPA(index, parseFloat(e.target.value) || 0)}
                          data-testid={`input-semester-sgpa-${index}`}
                        />
                      </div>
                    ))}
                  </div>

                  <div className="flex gap-4">
                    <Button 
                      onClick={calculateCGPA}
                      className="flex-1 btn-hover transition-all"
                      data-testid="button-calculate-cgpa"
                    >
                      <Calculator className="mr-2 h-4 w-4" />
                      Calculate CGPA
                    </Button>
                    <Button 
                      onClick={addCurrentSGPA}
                      variant="outline"
                      className="border-primary text-primary hover:bg-primary/5 btn-hover transition-all"
                      data-testid="button-add-current-sgpa"
                    >
                      <Plus className="mr-2 h-4 w-4" />
                      Add Current SGPA
                    </Button>
                  </div>
                </div>
              )}

              {/* CGPA Result */}
              {cgpaResult && (
                <div className="mt-6 bg-primary/5 border border-primary/20 rounded-lg p-6 slide-up" data-testid="cgpa-result-card">
                  <div className="text-center">
                    <div className="flex items-center justify-center mb-4">
                      <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mr-4">
                        <Medal className="text-primary text-2xl" />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-card-foreground">Overall CGPA</h3>
                        <p className="text-muted-foreground">Cumulative Grade Point Average</p>
                      </div>
                    </div>
                    <div className="text-5xl font-bold text-primary mb-4" data-testid="text-calculated-cgpa">
                      {cgpaResult.cgpa}
                    </div>
                    <div className="grid grid-cols-3 gap-4 text-center">
                      <div>
                        <p className="text-2xl font-semibold text-card-foreground" data-testid="text-total-semesters">{cgpaResult.totalSemesters}</p>
                        <p className="text-muted-foreground text-sm">Semesters</p>
                      </div>
                      <div>
                        <p className="text-2xl font-semibold text-secondary" data-testid="text-average-sgpa">{cgpaResult.averageSGPA}</p>
                        <p className="text-muted-foreground text-sm">Avg SGPA</p>
                      </div>
                      <div>
                        <p className="text-2xl font-semibold text-accent" data-testid="text-overall-grade">{cgpaResult.overallGrade}</p>
                        <p className="text-muted-foreground text-sm">Grade</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Achievements Section */}
          {unlockedAchievements.length > 0 && (
            <Card className="mt-8 card-shadow p-6 bg-gradient-to-r from-yellow-50 to-amber-50 border-yellow-200 dark:from-yellow-900/20 dark:to-amber-900/20 dark:border-yellow-800" data-testid="achievements-section">
              <CardContent className="p-0">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-yellow-500/20 rounded-full flex items-center justify-center mr-4">
                    <Award className="text-yellow-600 text-xl" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-card-foreground">Achievements Unlocked</h3>
                    <p className="text-muted-foreground text-sm">Your academic milestones</p>
                  </div>
                </div>
                
                <div className="grid gap-3">
                  {achievementDefinitions
                    .filter(achievement => unlockedAchievements.includes(achievement.id))
                    .map(achievement => {
                      const IconComponent = achievement.icon;
                      return (
                        <div key={achievement.id} className="flex items-center p-3 bg-yellow-100/50 rounded-lg border border-yellow-200 dark:bg-yellow-900/10 dark:border-yellow-800">
                          <div className="w-10 h-10 bg-yellow-500/20 rounded-full flex items-center justify-center mr-3">
                            <IconComponent className="h-5 w-5 text-yellow-600" />
                          </div>
                          <div className="flex-1">
                            <h4 className="font-medium text-card-foreground">{achievement.title}</h4>
                            <p className="text-sm text-muted-foreground">{achievement.description}</p>
                          </div>
                          <div className="text-2xl">🏆</div>
                        </div>
                      );
                    })}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Info Section */}
          <Card className="mt-8 card-shadow p-6" data-testid="info-section">
            <CardContent className="p-0">
              <h3 className="text-lg font-semibold text-card-foreground mb-4">
                <Info className="inline mr-2" />
                How It Works
              </h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium text-card-foreground mb-2">SGPA Calculation</h4>
                  <p className="text-muted-foreground text-sm mb-3">
                    SGPA = (Σ Credits × Grade Points) ÷ (Σ Credits)
                  </p>
                  <div className="bg-muted/10 p-3 rounded text-xs font-mono">
                    Example: <br/>
                    Subject 1: 4 credits × 8.0 = 32<br/>
                    Subject 2: 3 credits × 7.5 = 22.5<br/>
                    SGPA = (32 + 22.5) ÷ (4 + 3) = 7.79
                  </div>
                </div>
                <div>
                  <h4 className="font-medium text-card-foreground mb-2">CGPA Calculation</h4>
                  <p className="text-muted-foreground text-sm mb-3">
                    CGPA = (Σ All Semester SGPAs) ÷ (Number of Semesters)
                  </p>
                  <div className="bg-muted/10 p-3 rounded text-xs font-mono">
                    Example: <br/>
                    Sem 1: 8.25, Sem 2: 7.90<br/>
                    CGPA = (8.25 + 7.90) ÷ 2 = 8.08
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-6" data-testid="footer">
        <div className="container mx-auto px-4 text-center">
          <p className="text-muted-foreground">
            <span className="text-destructive mr-1">❤️</span>
            Made for students to track their academic progress with ease
          </p>
        </div>
      </footer>
    </div>
  );
}
