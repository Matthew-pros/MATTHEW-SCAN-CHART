import React, { useState, useEffect } from "react";
import { ChartAnalysis } from "@/entities/ChartAnalysis";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { 
  TrendingUp, 
  Upload, 
  BarChart3, 
  Activity,
  Target,
  Shield,
  ArrowUp,
  ArrowDown,
  Plus
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import StatsOverview from "../components/dashboard/StatsOverview";
import RecentAnalyses from "../components/dashboard/RecentAnalyses";
import MarketInsights from "../components/dashboard/MarketInsights";

export default function Dashboard() {
  const [analyses, setAnalyses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAnalyses();
  }, []);

  const loadAnalyses = async () => {
    try {
      const data = await ChartAnalysis.list("-created_date", 10);
      setAnalyses(data);
    } catch (error) {
      console.error("Error loading analyses:", error);
    } finally {
      setLoading(false);
    }
  };

  const getStats = () => {
    const completed = analyses.filter(a => a.analysis_status === 'completed');
    const bullish = completed.filter(a => a.technical_indicators?.trend === 'bullish').length;
    const bearish = completed.filter(a => a.technical_indicators?.trend === 'bearish').length;
    const avgConfidence = completed.reduce((sum, a) => sum + (a.ai_insights?.confidence_score || 0), 0) / (completed.length || 1);
    
    return {
      total: analyses.length,
      completed: completed.length,
      bullish,
      bearish,
      avgConfidence: Math.round(avgConfidence)
    };
  };

  const stats = getStats();

  return (
    <div className="min-h-screen p-4 md:p-8" style={{background: 'var(--background-gradient)'}}>
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold mb-2" style={{color: 'var(--primary-navy)'}}>
              Trading Dashboard
            </h1>
            <p className="text-gray-600 text-lg">AI-powered chart analysis and insights</p>
          </div>
          <Link to={createPageUrl("Scanner")}>
            <Button 
              size="lg"
              className="bg-gradient-to-r from-blue-600 to-orange-500 hover:from-blue-700 hover:to-orange-600 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
            >
              <Plus className="w-5 h-5 mr-2" />
              Scan New Chart
            </Button>
          </Link>
        </div>

        {/* Stats Overview */}
        <StatsOverview stats={stats} loading={loading} />

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Recent Analyses */}
          <div className="lg:col-span-2">
            <RecentAnalyses 
              analyses={analyses}
              loading={loading}
              onRefresh={loadAnalyses}
            />
          </div>

          {/* Market Insights Sidebar */}
          <div className="space-y-6">
            <MarketInsights />
            
            {/* Quick Actions */}
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
              <CardHeader className="pb-4">
                <CardTitle className="text-lg font-semibold" style={{color: 'var(--primary-navy)'}}>
                  Quick Actions
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Link to={createPageUrl("Scanner")}>
                  <Button variant="outline" className="w-full justify-start hover:bg-blue-50 border-blue-200">
                    <Upload className="w-4 h-4 mr-3" />
                    Upload Chart
                  </Button>
                </Link>
                <Link to={createPageUrl("History")}>
                  <Button variant="outline" className="w-full justify-start hover:bg-orange-50 border-orange-200">
                    <BarChart3 className="w-4 h-4 mr-3" />
                    View History
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Empty State */}
        {!loading && analyses.length === 0 && (
          <div className="text-center py-16">
            <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-br from-blue-100 to-orange-100 flex items-center justify-center">
              <TrendingUp className="w-12 h-12 text-blue-600" />
            </div>
            <h3 className="text-2xl font-bold mb-3" style={{color: 'var(--primary-navy)'}}>
              Ready to Analyze Charts?
            </h3>
            <p className="text-gray-600 mb-8 max-w-md mx-auto">
              Upload your first trading chart to get AI-powered technical analysis and trading insights.
            </p>
            <Link to={createPageUrl("Scanner")}>
              <Button 
                size="lg"
                className="bg-gradient-to-r from-blue-600 to-orange-500 hover:from-blue-700 hover:to-orange-600 text-white shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <Upload className="w-5 h-5 mr-2" />
                Upload Your First Chart
              </Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
