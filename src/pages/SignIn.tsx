import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Link } from "react-router-dom";
import logoHorizontal from "@/assets/logo-horizontal-gradient.svg";
import sailBackground from "@/assets/sail-background.png";

export default function SignIn() {
  const location = useLocation();
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [isCreatingAccount, setIsCreatingAccount] = useState(true);

  // Scroll to top when component mounts or route changes
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [location.pathname]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle authentication logic here
    console.log({ email, name, password, isCreatingAccount });
  };

  return (
    <div className="min-h-[80vh] grid lg:grid-cols-2">
      {/* Left side - Brand visual */}
      <motion.div
        className="hidden lg:flex relative bg-primary items-center justify-center overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        {/* Background pattern */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{ backgroundImage: `url(${sailBackground})` }}
        />

        {/* Content */}
        <div className="relative z-10 text-center space-y-8 px-12">
          <motion.img
            src={logoHorizontal}
            alt="WindShift"
            className="h-12 mx-auto"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          />

          <motion.div
            className="space-y-4"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl font-heading text-white">
              Full-scope diligence platform
            </h1>
            <p className="text-xl text-white/80">
              From intake to IC — one workspace for decisive teams
            </p>
          </motion.div>

          <motion.div
            className="flex flex-wrap justify-center gap-3 pt-4"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.6 }}
          >
            {["WindShift Exchange", "WindShift Workspace", "Project Knowledge Base", "Document Intelligence"].map((item, idx) => (
              <div
                key={item}
                className="px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-sm text-white"
              >
                {item}
              </div>
            ))}
          </motion.div>
        </div>
      </motion.div>

      {/* Right side - Form */}
      <div className="flex items-center justify-center p-8 bg-background">
        <motion.div
          className="w-full max-w-md space-y-8"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Mobile logo */}
          <div className="lg:hidden text-center mb-8">
            <Link to="/">
              <img src={logoHorizontal} alt="WindShift" className="h-10 mx-auto" />
            </Link>
          </div>

          <div className="space-y-2 text-center">
            <h2 className="text-3xl font-heading text-primary">
              {isCreatingAccount ? "Create your account" : "Welcome back"}
            </h2>
            <p className="text-muted-foreground">
              {isCreatingAccount
                ? <>Create an account to explore the demo workspace.<br />No credit card required.</>
                : "Sign in to continue to your workspace"}
            </p>
          </div>

          <Card className="p-6 shadow-elegant">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Email field */}
              <div className="space-y-2">
                <Label htmlFor="email">Work email *</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="you@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="transition-smooth"
                />
              </div>

              {/* Name field (optional, shown when creating account) */}
              {isCreatingAccount && (
                <div className="space-y-2">
                  <Label htmlFor="name">Name (optional)</Label>
                  <Input
                    id="name"
                    type="text"
                    placeholder="Your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="transition-smooth"
                  />
                </div>
              )}

              {/* Password field */}
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="transition-smooth"
                />
              </div>

              {/* Submit button */}
              <Button
                type="submit"
                className="w-full bg-secondary hover:bg-secondary/90 text-secondary-foreground"
                size="lg"
              >
                {isCreatingAccount ? "Create account" : "Continue"}
              </Button>

              {/* Magic link option */}
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-border" />
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-2 bg-card text-muted-foreground">or</span>
                </div>
              </div>

              <Button
                type="button"
                variant="outline"
                className="w-full"
                size="lg"
              >
                Send magic link
              </Button>
            </form>
          </Card>

          {/* Toggle between sign in and create account */}
          <div className="text-center text-sm">
            <button
              type="button"
              onClick={() => setIsCreatingAccount(!isCreatingAccount)}
              className="text-secondary hover:text-secondary/80 transition-colors font-medium"
            >
              {isCreatingAccount
                ? "Already have an account? Sign in"
                : "Don't have an account? Create one"}
            </button>
          </div>

          {/* SSO note */}
          <p className="text-xs text-center text-muted-foreground">
            SSO options available for enterprise plans
          </p>
        </motion.div>
      </div>
    </div>
  );
}
