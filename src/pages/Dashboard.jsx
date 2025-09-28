

// "use client"

// import { useEffect, useState } from "react"
// import { motion, AnimatePresence } from "framer-motion"
// import {
//   Bell,
//   BookOpen,
//   Heart,
//   Camera,
//   ChevronDown,
//   Cloud,
//   Crown,
//   Download,
//   FileText,
//   Home,
//   Menu,
//   MessageSquare,
//   PanelLeft,
//   Plus,
//   Search,
//   Settings,
//   Sparkles,
//   Star,
//   Trash,
//   Users,
//   X,
//   MapPin,
//   Coffee,
//   Calendar,
// } from "lucide-react"

// import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar"
// import { Badge } from "../ui/badge"
// import { Button } from "../ui/button"
// import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "../ui/card"
// import { Input } from "../ui/input"
// import { Progress } from "../ui/progress"
// import { ScrollArea } from "../ui/scroll-area"
// import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs"
// import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "../ui/tooltip"
// import { cn } from "../lib/utils"

// const apps = [
//   {
//     name: "Perfect Match",
//     icon: <Heart className="text-pink-500" />,
//     description: "AI-powered compatibility matching",
//     category: "Matching",
//     recent: true,
//     new: false,
//     progress: 100,
//   },
//   {
//     name: "Chat Connect",
//     icon: <MessageSquare className="text-purple-500" />,
//     description: "Seamless messaging and video calls",
//     category: "Communication",
//     recent: true,
//     new: false,
//     progress: 100,
//   },
//   {
//     name: "Date Planner",
//     icon: <Calendar className="text-rose-500" />,
//     description: "Plan perfect dates and activities",
//     category: "Dating",
//     recent: true,
//     new: false,
//     progress: 100,
//   },
//   {
//     name: "Profile Boost",
//     icon: <Sparkles className="text-violet-500" />,
//     description: "Enhance your dating profile",
//     category: "Profile",
//     recent: false,
//     new: false,
//     progress: 100,
//   },
//   {
//     name: "Love Stories",
//     icon: <BookOpen className="text-pink-600" />,
//     description: "Share and discover romantic stories",
//     category: "Social",
//     recent: false,
//     new: false,
//     progress: 100,
//   },
//   {
//     name: "Compatibility Quiz",
//     icon: <Star className="text-fuchsia-500" />,
//     description: "Discover your dating personality",
//     category: "Discovery",
//     recent: false,
//     new: true,
//     progress: 85,
//   },
//   {
//     name: "Date Photos",
//     icon: <Camera className="text-rose-400" />,
//     description: "Capture and share special moments",
//     category: "Photography",
//     recent: false,
//     new: false,
//     progress: 100,
//   },
//   {
//     name: "Love Letters",
//     icon: <FileText className="text-purple-600" />,
//     description: "Write heartfelt messages",
//     category: "Communication",
//     recent: false,
//     new: false,
//     progress: 100,
//   },
//   {
//     name: "Event Finder",
//     icon: <MapPin className="text-pink-400" />,
//     description: "Find romantic events nearby",
//     category: "Events",
//     recent: false,
//     new: true,
//     progress: 70,
//   },
//   {
//     name: "Couple Goals",
//     icon: <Users className="text-violet-400" />,
//     description: "Relationship milestones tracker",
//     category: "Relationship",
//     recent: false,
//     new: true,
//     progress: 60,
//   },
//   {
//     name: "Love Language",
//     icon: <Heart className="text-rose-500" />,
//     description: "Understand your love language",
//     category: "Psychology",
//     recent: false,
//     new: false,
//     progress: 100,
//   },
//   {
//     name: "Date Night",
//     icon: <Coffee className="text-pink-500" />,
//     description: "Curated date night experiences",
//     category: "Dating",
//     recent: false,
//     new: false,
//     progress: 100,
//   },
// ]

// const projects = [
//   {
//     name: "Summer Romance",
//     description: "Find your perfect summer love connection",
//     progress: 75,
//     dueDate: "June 15, 2025",
//     members: 4,
//     files: 23,
//   },
//   {
//     name: "Valentine's Campaign",
//     description: "Special Valentine's Day matching event",
//     progress: 60,
//     dueDate: "February 14, 2025",
//     members: 6,
//     files: 42,
//   },
//   {
//     name: "Profile Makeover",
//     description: "Complete profile optimization guide",
//     progress: 90,
//     dueDate: "May 25, 2025",
//     members: 3,
//     files: 18,
//   },
//   {
//     name: "Love Festival",
//     description: "Annual love and dating festival",
//     progress: 40,
//     dueDate: "August 10, 2025",
//     members: 5,
//     files: 31,
//   },
// ]

// const tutorials = [
//   {
//     title: "Mastering Your Dating Profile",
//     description: "Create an irresistible profile that attracts your ideal match",
//     duration: "1h 45m",
//     level: "Beginner",
//     instructor: "Emma Love",
//     category: "Profile",
//     views: "24K",
//   },
//   {
//     title: "First Date Conversation Skills",
//     description: "Essential techniques for meaningful first date conversations",
//     duration: "2h 20m",
//     level: "Intermediate",
//     instructor: "David Romance",
//     category: "Dating",
//     views: "56K",
//   },
//   {
//     title: "Long Distance Relationships",
//     description: "Making love work across the miles",
//     duration: "3h 10m",
//     level: "Advanced",
//     instructor: "Sarah Connection",
//     category: "Relationships",
//     views: "32K",
//   },
//   {
//     title: "Understanding Love Languages",
//     description: "Discover how you and your partner express love",
//     duration: "1h 30m",
//     level: "Beginner",
//     instructor: "Dr. Heart",
//     category: "Psychology",
//     views: "18K",
//   },
//   {
//     title: "Building Emotional Intimacy",
//     description: "Deepen your connection with meaningful conversations",
//     duration: "2h 05m",
//     level: "Intermediate",
//     instructor: "Lisa Bonds",
//     category: "Relationships",
//     views: "41K",
//   },
// ]

// const sidebarItems = [
//   {
//     title: "Home",
//     icon: <Home />,
//     isActive: true,
//   },
//   {
//     title: "Discover",
//     icon: <Heart />,
//     badge: "12",
//     items: [
//       { title: "New Matches", url: "#", badge: "5" },
//       { title: "Nearby", url: "#" },
//       { title: "Favorites", url: "#", badge: "3" },
//       { title: "Visited", url: "#" },
//     ],
//   },
//   {
//     title: "Messages",
//     icon: <MessageSquare />,
//     badge: "7",
//     items: [
//       { title: "Active Chats", url: "#", badge: "7" },
//       { title: "Archived", url: "#" },
//       { title: "Video Calls", url: "#" },
//       { title: "Voice Notes", url: "#" },
//     ],
//   },
//   {
//     title: "Matches",
//     icon: <Users />,
//     badge: "24",
//     items: [
//       { title: "Recent Matches", url: "#", badge: "12" },
//       { title: "Super Likes", url: "#", badge: "3" },
//       { title: "Mutual Friends", url: "#" },
//     ],
//   },
//   {
//     title: "Events",
//     icon: <Calendar />,
//     items: [
//       { title: "Speed Dating", url: "#" },
//       { title: "Singles Mixers", url: "#" },
//       { title: "Virtual Events", url: "#" },
//       { title: "Workshops", url: "#" },
//     ],
//   },
//   {
//     title: "Community",
//     icon: <Users />,
//     items: [
//       { title: "Success Stories", url: "#" },
//       { title: "Dating Tips", url: "#" },
//       { title: "Forums", url: "#" },
//       { title: "Support", url: "#" },
//     ],
//   },
//   {
//     title: "Premium",
//     icon: <Crown />,
//     items: [
//       { title: "Upgrade Plan", url: "#" },
//       { title: "Boost Profile", url: "#" },
//       { title: "Super Likes", url: "#" },
//       { title: "Read Receipts", url: "#" },
//     ],
//   },
// ]

// export default function Dashboard() {
//   const [progress, setProgress] = useState(0)
//   const [notifications, setNotifications] = useState(5)
//   const [activeTab, setActiveTab] = useState("home")
//   const [sidebarOpen, setSidebarOpen] = useState(true)
//   const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
//   const [expandedItems, setExpandedItems] = useState({})

//   // Simulate progress loading
//   useEffect(() => {
//     const timer = setTimeout(() => setProgress(100), 1000)
//     return () => clearTimeout(timer)
//   }, [])

//   const toggleExpanded = (title) => {
//     setExpandedItems((prev) => ({
//       ...prev,
//       [title]: !prev[title],
//     }))
//   }

//   const FloatingHearts = () => (
//     <div className="absolute inset-0 overflow-hidden pointer-events-none">
//       {[...Array(6)].map((_, i) => (
//         <motion.div
//           key={i}
//           className="absolute text-pink-500/20"
//           initial={{
//             x: Math.random() * window.innerWidth,
//             y: window.innerHeight + 50,
//             scale: Math.random() * 0.5 + 0.5,
//           }}
//           animate={{
//             y: -50,
//             x: Math.random() * window.innerWidth,
//           }}
//           transition={{
//             duration: Math.random() * 10 + 15,
//             repeat: Number.POSITIVE_INFINITY,
//             ease: "linear",
//             delay: Math.random() * 5,
//           }}
//         >
//           <Heart className="w-6 h-6" fill="currentColor" />
//         </motion.div>
//       ))}
//     </div>
//   )

//   return (
//     <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-gray-900 via-purple-900/20 to-pink-900/20">
//       <motion.div
//         className="absolute inset-0 -z-10 opacity-30"
//         animate={{
//           background: [
//             "radial-gradient(circle at 50% 50%, rgba(236, 72, 153, 0.3) 0%, rgba(147, 51, 234, 0.3) 50%, rgba(0, 0, 0, 0) 100%)",
//             "radial-gradient(circle at 30% 70%, rgba(219, 39, 119, 0.3) 0%, rgba(168, 85, 247, 0.3) 50%, rgba(0, 0, 0, 0) 100%)",
//             "radial-gradient(circle at 70% 30%, rgba(244, 114, 182, 0.3) 0%, rgba(139, 92, 246, 0.3) 50%, rgba(0, 0, 0, 0) 100%)",
//             "radial-gradient(circle at 50% 50%, rgba(236, 72, 153, 0.3) 0%, rgba(147, 51, 234, 0.3) 50%, rgba(0, 0, 0, 0) 100%)",
//           ],
//         }}
//         transition={{ duration: 20, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
//       />

//       <FloatingHearts />

//       {/* Mobile menu overlay */}
//       {mobileMenuOpen && (
//         <div className="fixed inset-0 z-40 bg-black/50 md:hidden" onClick={() => setMobileMenuOpen(false)} />
//       )}

//       <div
//         className={cn(
//           "fixed inset-y-0 left-0 z-50 w-64 transform bg-gray-900/95 backdrop-blur-xl border-r border-pink-500/20 transition-transform duration-300 ease-in-out md:hidden",
//           mobileMenuOpen ? "translate-x-0" : "-translate-x-full",
//         )}
//       >
//         <div className="flex h-full flex-col">
//           <div className="flex items-center justify-between p-4">
//             <div className="flex items-center gap-3">
//               <div className="flex aspect-square size-10 items-center justify-center rounded-2xl bg-gradient-to-br from-pink-500 to-purple-600 text-white">
//                 <Heart className="size-5" fill="currentColor" />
//               </div>
//               <div>
//                 <h2 className="font-semibold text-white">LoveMatch</h2>
//                 <p className="text-xs text-pink-300">Find Your Soulmate</p>
//               </div>
//             </div>
//             <Button
//               variant="ghost"
//               size="icon"
//               onClick={() => setMobileMenuOpen(false)}
//               className="text-white hover:bg-pink-500/20"
//             >
//               <X className="h-5 w-5" />
//             </Button>
//           </div>

//           <div className="px-3 py-2">
//             <div className="relative">
//               <Search className="absolute left-3 top-3 h-4 w-4 text-pink-300" />
//               <Input
//                 type="search"
//                 placeholder="Search..."
//                 className="w-full rounded-2xl bg-gray-800/50 border-pink-500/20 text-white placeholder:text-pink-300/50 pl-9 pr-4 py-2"
//               />
//             </div>
//           </div>

//           <ScrollArea className="flex-1 px-3 py-2">
//             <div className="space-y-1">
//               {sidebarItems.map((item) => (
//                 <div key={item.title} className="mb-1">
//                   <button
//                     className={cn(
//                       "flex w-full items-center justify-between rounded-2xl px-3 py-2 text-sm font-medium transition-colors",
//                       item.isActive
//                         ? "bg-gradient-to-r from-pink-500/20 to-purple-500/20 text-pink-300 border border-pink-500/30"
//                         : "text-gray-300 hover:bg-pink-500/10 hover:text-pink-300",
//                     )}
//                     onClick={() => item.items && toggleExpanded(item.title)}
//                   >
//                     <div className="flex items-center gap-3">
//                       {item.icon}
//                       <span>{item.title}</span>
//                     </div>
//                     {item.badge && (
//                       <Badge
//                         variant="outline"
//                         className="ml-auto rounded-full px-2 py-0.5 text-xs bg-pink-500/20 text-pink-300 border-pink-500/30"
//                       >
//                         {item.badge}
//                       </Badge>
//                     )}
//                     {item.items && (
//                       <ChevronDown
//                         className={cn(
//                           "ml-2 h-4 w-4 transition-transform",
//                           expandedItems[item.title] ? "rotate-180" : "",
//                         )}
//                       />
//                     )}
//                   </button>

//                   {item.items && expandedItems[item.title] && (
//                     <div className="mt-1 ml-6 space-y-1 border-l pl-3">
//                       {item.items.map((subItem) => (
//                         <a
//                           key={subItem.title}
//                           href={subItem.url}
//                           className="flex items-center justify-between rounded-2xl px-3 py-2 text-sm hover:bg-pink-500/10 text-gray-300 hover:text-pink-300"
//                         >
//                           {subItem.title}
//                           {subItem.badge && (
//                             <Badge
//                               variant="outline"
//                               className="ml-auto rounded-full px-2 py-0.5 text-xs bg-pink-500/20 text-pink-300 border-pink-500/30"
//                             >
//                               {subItem.badge}
//                             </Badge>
//                           )}
//                         </a>
//                       ))}
//                     </div>
//                   )}
//                 </div>
//               ))}
//             </div>
//           </ScrollArea>

//           <div className="border-t p-3">
//             <div className="space-y-1">
//               <button className="flex w-full items-center gap-3 rounded-2xl px-3 py-2 text-sm font-medium hover:bg-pink-500/10 text-gray-300 hover:text-pink-300">
//                 <Settings className="h-5 w-5 text-pink-300" />
//                 <span>Settings</span>
//               </button>
//               <button className="flex w-full items-center justify-between rounded-2xl px-3 py-2 text-sm font-medium hover:bg-pink-500/10 text-gray-300 hover:text-pink-300">
//                 <div className="flex items-center gap-3">
//                   <Avatar className="h-6 w-6">
//                     <AvatarImage src="/placeholder.svg?height=32&width=32" alt="User" />
//                     <AvatarFallback>JD</AvatarFallback>
//                   </Avatar>
//                   <span>John Doe</span>
//                 </div>
//                 <Badge variant="outline" className="ml-auto bg-pink-500/20 text-pink-300 border-pink-500/30">
//                   Pro
//                 </Badge>
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>

//       <div
//         className={cn(
//           "fixed inset-y-0 left-0 z-30 hidden w-64 transform border-r border-pink-500/20 bg-gray-900/95 backdrop-blur-xl transition-transform duration-300 ease-in-out md:block",
//           sidebarOpen ? "translate-x-0" : "-translate-x-full",
//         )}
//       >
//         <div className="flex h-full flex-col">
//           <div className="p-4">
//             <div className="flex items-center gap-3">
//               <div className="flex aspect-square size-10 items-center justify-center rounded-2xl bg-gradient-to-br from-pink-500 to-purple-600 text-white">
//                 <Heart className="size-5" fill="currentColor" />
//               </div>
//               <div>
//                 <h2 className="font-semibold text-white">LoveMatch</h2>
//                 <p className="text-xs text-pink-300">Find Your Soulmate</p>
//               </div>
//             </div>
//           </div>

//           <div className="px-3 py-2">
//             <div className="relative">
//               <Search className="absolute left-3 top-3 h-4 w-4 text-pink-300" />
//               <Input
//                 type="search"
//                 placeholder="Search..."
//                 className="w-full rounded-2xl bg-gray-800/50 border-pink-500/20 text-white placeholder:text-pink-300/50 pl-9 pr-4 py-2"
//               />
//             </div>
//           </div>

//           <ScrollArea className="flex-1 px-3 py-2">
//             <div className="space-y-1">
//               {sidebarItems.map((item) => (
//                 <div key={item.title} className="mb-1">
//                   <button
//                     className={cn(
//                       "flex w-full items-center justify-between rounded-2xl px-3 py-2 text-sm font-medium transition-colors",
//                       item.isActive
//                         ? "bg-gradient-to-r from-pink-500/20 to-purple-500/20 text-pink-300 border border-pink-500/30"
//                         : "text-gray-300 hover:bg-pink-500/10 hover:text-pink-300",
//                     )}
//                     onClick={() => item.items && toggleExpanded(item.title)}
//                   >
//                     <div className="flex items-center gap-3">
//                       {item.icon}
//                       <span>{item.title}</span>
//                     </div>
//                     {item.badge && (
//                       <Badge
//                         variant="outline"
//                         className="ml-auto rounded-full px-2 py-0.5 text-xs bg-pink-500/20 text-pink-300 border-pink-500/30"
//                       >
//                         {item.badge}
//                       </Badge>
//                     )}
//                     {item.items && (
//                       <ChevronDown
//                         className={cn(
//                           "ml-2 h-4 w-4 transition-transform",
//                           expandedItems[item.title] ? "rotate-180" : "",
//                         )}
//                       />
//                     )}
//                   </button>

//                   {item.items && expandedItems[item.title] && (
//                     <div className="mt-1 ml-6 space-y-1 border-l pl-3">
//                       {item.items.map((subItem) => (
//                         <a
//                           key={subItem.title}
//                           href={subItem.url}
//                           className="flex items-center justify-between rounded-2xl px-3 py-2 text-sm hover:bg-pink-500/10 text-gray-300 hover:text-pink-300"
//                         >
//                           {subItem.title}
//                           {subItem.badge && (
//                             <Badge
//                               variant="outline"
//                               className="ml-auto rounded-full px-2 py-0.5 text-xs bg-pink-500/20 text-pink-300 border-pink-500/30"
//                             >
//                               {subItem.badge}
//                             </Badge>
//                           )}
//                         </a>
//                       ))}
//                     </div>
//                   )}
//                 </div>
//               ))}
//             </div>
//           </ScrollArea>

//           <div className="border-t p-3">
//             <div className="space-y-1">
//               <button className="flex w-full items-center gap-3 rounded-2xl px-3 py-2 text-sm font-medium hover:bg-pink-500/10 text-gray-300 hover:text-pink-300">
//                 <Settings className="h-5 w-5 text-pink-300" />
//                 <span>Settings</span>
//               </button>
//               <button className="flex w-full items-center justify-between rounded-2xl px-3 py-2 text-sm font-medium hover:bg-pink-500/10 text-gray-300 hover:text-pink-300">
//                 <div className="flex items-center gap-3">
//                   <Avatar className="h-6 w-6">
//                     <AvatarImage src="/placeholder.svg?height=32&width=32" alt="User" />
//                     <AvatarFallback>JD</AvatarFallback>
//                   </Avatar>
//                   <span>John Doe</span>
//                 </div>
//                 <Badge variant="outline" className="ml-auto bg-pink-500/20 text-pink-300 border-pink-500/30">
//                   Pro
//                 </Badge>
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>

//       <div className={cn("min-h-screen transition-all duration-300 ease-in-out", sidebarOpen ? "md:pl-64" : "md:pl-0")}>
//         <header className="sticky top-0 z-10 flex h-16 items-center gap-3 border-b border-pink-500/20 bg-gray-900/95 backdrop-blur-xl px-4">
//           <Button
//             variant="ghost"
//             size="icon"
//             className="md:hidden text-white hover:bg-pink-500/20"
//             onClick={() => setMobileMenuOpen(true)}
//           >
//             <Menu className="h-5 w-5" />
//           </Button>
//           <Button
//             variant="ghost"
//             size="icon"
//             className="hidden md:flex text-white hover:bg-pink-500/20"
//             onClick={() => setSidebarOpen(!sidebarOpen)}
//           >
//             <PanelLeft className="h-5 w-5" />
//           </Button>
//           <div className="flex flex-1 items-center justify-between">
//             <h1 className="text-xl font-semibold text-white">LoveMatch Dashboard</h1>
//             <div className="flex items-center gap-3">
//               <TooltipProvider>
//                 <Tooltip>
//                   <TooltipTrigger asChild>
//                     <Button variant="ghost" size="icon" className="rounded-2xl text-white hover:bg-pink-500/20">
//                       <Cloud className="h-5 w-5" />
//                     </Button>
//                   </TooltipTrigger>
//                   <TooltipContent>Cloud Storage</TooltipContent>
//                 </Tooltip>
//               </TooltipProvider>

//               <TooltipProvider>
//                 <Tooltip>
//                   <TooltipTrigger asChild>
//                     <Button variant="ghost" size="icon" className="rounded-2xl text-white hover:bg-pink-500/20">
//                       <MessageSquare className="h-5 w-5" />
//                     </Button>
//                   </TooltipTrigger>
//                   <TooltipContent>Messages</TooltipContent>
//                 </Tooltip>
//               </TooltipProvider>

//               <TooltipProvider>
//                 <Tooltip>
//                   <TooltipTrigger asChild>
//                     <Button
//                       variant="ghost"
//                       size="icon"
//                       className="rounded-2xl relative text-white hover:bg-pink-500/20"
//                     >
//                       <Bell className="h-5 w-5" />
//                       {notifications > 0 && (
//                         <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs text-white">
//                           {notifications}
//                         </span>
//                       )}
//                     </Button>
//                   </TooltipTrigger>
//                   <TooltipContent>Notifications</TooltipContent>
//                 </Tooltip>
//               </TooltipProvider>

//               <Avatar className="h-9 w-9 border-2 border-pink-500">
//                 <AvatarImage src="/placeholder.svg?height=40&width=40" alt="User" />
//                 <AvatarFallback>JD</AvatarFallback>
//               </Avatar>
//             </div>
//           </div>
//         </header>

//         <main className="flex-1 p-4 md:p-6">
//           <Tabs defaultValue="home" value={activeTab} onValueChange={setActiveTab} className="w-full">
//             <div className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
//               <TabsList className="grid w-full max-w-[600px] grid-cols-5 rounded-2xl p-1 bg-gray-800/50 border border-pink-500/20">
//                 <TabsTrigger
//                   value="home"
//                   className="rounded-xl text-pink-300 data-[state=active]:bg-gradient-to-r data-[state=active]:from-pink-500 data-[state=active]:to-purple-500 data-[state=active]:text-white hover:text-pink-200"
//                 >
//                   Home
//                 </TabsTrigger>
//                 <TabsTrigger
//                   value="apps"
//                   className="rounded-xl text-pink-300 data-[state=active]:bg-gradient-to-r data-[state=active]:from-pink-500 data-[state=active]:to-purple-500 data-[state=active]:text-white hover:text-pink-200"
//                 >
//                   Apps
//                 </TabsTrigger>
//                 <TabsTrigger
//                   value="files"
//                   className="rounded-xl text-pink-300 data-[state=active]:bg-gradient-to-r data-[state=active]:from-pink-500 data-[state=active]:to-purple-500 data-[state=active]:text-white hover:text-pink-200"
//                 >
//                   Matches
//                 </TabsTrigger>
//                 <TabsTrigger
//                   value="projects"
//                   className="rounded-xl text-pink-300 data-[state=active]:bg-gradient-to-r data-[state=active]:from-pink-500 data-[state=active]:to-purple-500 data-[state=active]:text-white hover:text-pink-200"
//                 >
//                   Events
//                 </TabsTrigger>
//                 <TabsTrigger
//                   value="learn"
//                   className="rounded-xl text-pink-300 data-[state=active]:bg-gradient-to-r data-[state=active]:from-pink-500 data-[state=active]:to-purple-500 data-[state=active]:text-white hover:text-pink-200"
//                 >
//                   Learn
//                 </TabsTrigger>
//               </TabsList>
//               <div className="hidden md:flex gap-2">
//                 <Button
//                   variant="outline"
//                   className="rounded-2xl bg-transparent border-pink-500/30 text-pink-300 hover:bg-pink-500/10"
//                 >
//                   <Download className="mr-2 h-4 w-4" />
//                   Get Premium
//                 </Button>
//                 <Button className="rounded-2xl bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700">
//                   <Plus className="mr-2 h-4 w-4" />
//                   Start Matching
//                 </Button>
//               </div>
//             </div>

//             <AnimatePresence mode="wait">
//               <motion.div
//                 key={activeTab}
//                 initial={{ opacity: 0, y: 10 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 exit={{ opacity: 0, y: -10 }}
//                 transition={{ duration: 0.2 }}
//               >
//                 <TabsContent value="home" className="mt-0 space-y-8">
//                   <section>
//                     <motion.div
//                       initial={{ opacity: 0, y: 20 }}
//                       animate={{ opacity: 1, y: 0 }}
//                       transition={{ duration: 0.5 }}
//                       className="overflow-hidden rounded-3xl bg-gradient-to-r from-pink-600 via-purple-600 to-violet-600 p-8 text-white relative"
//                     >
//                       <div className="absolute inset-0 bg-black/20" />
//                       <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
//                         <div className="space-y-4">
//                           <Badge className="rounded-xl bg-white/20 text-white hover:bg-white/30">Premium Member</Badge>
//                           <h2 className="text-3xl font-bold">Welcome to Your Love Journey</h2>
//                           <p className="max-w-[600px] text-white/80">
//                             Discover meaningful connections with our AI-powered matching system designed to find your
//                             perfect soulmate.
//                           </p>
//                           <div className="flex flex-wrap gap-3">
//                             <Button className="rounded-2xl bg-white text-pink-600 hover:bg-white/90">
//                               Find Matches
//                             </Button>
//                             <Button
//                               variant="outline"
//                               className="rounded-2xl border-white bg-transparent text-white hover:bg-white/10"
//                             >
//                               Take Compatibility Quiz
//                             </Button>
//                           </div>
//                         </div>
//                         <div className="hidden lg:block">
//                           <motion.div
//                             animate={{ rotate: 360 }}
//                             transition={{ duration: 30, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
//                             className="relative h-40 w-40"
//                           >
//                             <div className="absolute inset-0 rounded-full bg-white/10 backdrop-blur-md" />
//                             <div className="absolute inset-4 rounded-full bg-white/20 flex items-center justify-center">
//                               <Heart className="w-8 h-8 text-white" fill="currentColor" />
//                             </div>
//                           </motion.div>
//                         </div>
//                       </div>
//                     </motion.div>
//                   </section>

//                   <section className="space-y-4">
//                     <div className="flex items-center justify-between">
//                       <h2 className="text-2xl font-semibold text-white">Featured Apps</h2>
//                       <Button variant="ghost" className="rounded-2xl text-pink-300 hover:text-pink-200">
//                         View All
//                       </Button>
//                     </div>
//                     <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
//                       {apps.map((app) => (
//                         <motion.div key={app.name} whileHover={{ scale: 1.02, y: -5 }} whileTap={{ scale: 0.98 }}>
//                           <Card className="rounded-3xl border-2 border-pink-500/20 bg-gray-800/50 backdrop-blur-xl text-white transition-all duration-300 hover:border-pink-500/50">
//                             <CardHeader className="pb-2">
//                               <div className="flex items-center justify-between">
//                                 <div className="flex size-12 items-center justify-center rounded-2xl bg-pink-500/20">
//                                   {app.icon}
//                                 </div>
//                                 <Button
//                                   variant="ghost"
//                                   size="icon"
//                                   className="size-8 rounded-2xl text-pink-300 hover:bg-pink-500/20"
//                                 >
//                                   <Star className="size-4" />
//                                 </Button>
//                               </div>
//                             </CardHeader>
//                             <CardContent className="pb-2">
//                               <CardTitle className="text-lg">{app.name}</CardTitle>
//                               <CardDescription className="text-pink-300">{app.description}</CardDescription>
//                             </CardContent>
//                             <CardFooter className="flex items-center gap-2">
//                               {app.progress < 100 ? (
//                                 <div className="w-full space-y-2">
//                                   <Progress value={app.progress} className="h-2 rounded-xl bg-pink-500/20" />
//                                   <span className="text-sm text-pink-300">Downloading... {app.progress}%</span>
//                                 </div>
//                               ) : (
//                                 <>
//                                   <Button className="w-full rounded-2xl bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700">
//                                     Open
//                                   </Button>
//                                   <Button
//                                     size="icon"
//                                     variant="ghost"
//                                     className="rounded-2xl text-pink-300 hover:bg-pink-500/20"
//                                   >
//                                     <Trash className="size-4 text-pink-300" />
//                                   </Button>
//                                 </>
//                               )}
//                             </CardFooter>
//                           </Card>
//                         </motion.div>
//                       ))}
//                     </div>
//                   </section>

//                   <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
//                     <section className="space-y-4">
//                       <div className="flex items-center justify-between">
//                         <h2 className="text-2xl font-semibold text-white">Upcoming Events</h2>
//                         <Button variant="ghost" className="rounded-2xl text-pink-300 hover:text-pink-200">
//                           View All
//                         </Button>
//                       </div>
//                       <div className="rounded-3xl border border-pink-500/20 bg-gray-800/50 backdrop-blur-xl">
//                         <div className="grid grid-cols-1 divide-y divide-pink-500/20">
//                           {projects.slice(0, 3).map((project) => (
//                             <motion.div
//                               key={project.name}
//                               whileHover={{ backgroundColor: "rgba(236, 72, 153, 0.05)" }}
//                               className="p-4"
//                             >
//                               <div className="mb-2 flex items-center justify-between">
//                                 <h3 className="font-medium text-white">{project.name}</h3>
//                                 <Badge
//                                   variant="outline"
//                                   className="rounded-xl bg-pink-500/20 text-pink-300 border-pink-500/30"
//                                 >
//                                   Due {project.dueDate}
//                                 </Badge>
//                               </div>
//                               <p className="mb-3 text-sm text-pink-300">{project.description}</p>
//                               <div className="space-y-2">
//                                 <div className="flex items-center justify-between text-sm">
//                                   <span className="text-pink-300">Progress</span>
//                                   <span className="text-pink-300">{project.progress}%</span>
//                                 </div>
//                                 <Progress value={project.progress} className="h-2 rounded-xl bg-pink-500/20" />
//                               </div>
//                               <div className="mt-3 flex items-center justify-between text-sm text-pink-300">
//                                 <div className="flex items-center">
//                                   <Users className="mr-1 size-4" />
//                                   {project.members} members
//                                 </div>
//                                 <div className="flex items-center">
//                                   <FileText className="mr-1 size-4" />
//                                   {project.files} files
//                                 </div>
//                               </div>
//                             </motion.div>
//                           ))}
//                         </div>
//                       </div>
//                     </section>
//                   </div>
//                 </TabsContent>

//                 <TabsContent value="apps" className="mt-0 space-y-8">
//                   <section>
//                     <motion.div
//                       initial={{ opacity: 0, y: 20 }}
//                       animate={{ opacity: 1, y: 0 }}
//                       transition={{ duration: 0.5 }}
//                       className="overflow-hidden rounded-3xl bg-gradient-to-r from-pink-600 via-red-600 to-orange-600 p-8 text-white"
//                     >
//                       <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
//                         <div className="space-y-2">
//                           <h2 className="text-3xl font-bold">Creative Apps Collection</h2>
//                           <p className="max-w-[600px] text-white/80">
//                             Discover our full suite of professional design and creative applications.
//                           </p>
//                         </div>
//                         <Button className="w-fit rounded-2xl bg-white text-red-700 hover:bg-white/90">
//                           <Download className="mr-2 size-4" />
//                           Install Desktop App
//                         </Button>
//                       </div>
//                     </motion.div>
//                   </section>

//                   <div className="mb-6 flex flex-wrap gap-3">
//                     <Button
//                       variant="outline"
//                       className="rounded-2xl bg-transparent text-pink-300 border-pink-500/30 hover:bg-pink-500/10"
//                     >
//                       All Categories
//                     </Button>
//                     <Button
//                       variant="outline"
//                       className="rounded-2xl bg-transparent text-pink-300 border-pink-500/30 hover:bg-pink-500/10"
//                     >
//                       Creative
//                     </Button>
//                     <Button
//                       variant="outline"
//                       className="rounded-2xl bg-transparent text-pink-300 border-pink-500/30 hover:bg-pink-500/10"
//                     >
//                       Design
//                     </Button>
//                     <Button
//                       variant="outline"
//                       className="rounded-2xl bg-transparent text-pink-300 border-pink-500/30 hover:bg-pink-500/10"
//                     >
//                       Video
//                     </Button>
//                     <Button
//                       variant="outline"
//                       className="rounded-2xl bg-transparent text-pink-300 border-pink-500/30 hover:bg-pink-500/10"
//                     >
//                       Photography
//                     </Button>
//                     <Button
//                       variant="outline"
//                       className="rounded-2xl bg-transparent text-pink-300 border-pink-500/30 hover:bg-pink-500/10"
//                     >
//                       3D
//                     </Button>
//                     <Button
//                       variant="outline"
//                       className="rounded-2xl bg-transparent text-pink-300 border-pink-500/30 hover:bg-pink-500/10"
//                     >
//                       Web
//                     </Button>
//                   </div>

//                   <section className="space-y-4">
//                     <div className="flex items-center justify-between">
//                       <h2 className="text-2xl font-semibold text-white">Featured Apps</h2>
//                       <Button variant="ghost" className="rounded-2xl text-pink-300 hover:text-pink-200">
//                         View All
//                       </Button>
//                     </div>
//                     <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
//                       {apps.map((app) => (
//                         <motion.div key={app.name} whileHover={{ scale: 1.02, y: -5 }} whileTap={{ scale: 0.98 }}>
//                           <Card className="rounded-3xl border-2 border-pink-500/20 bg-gray-800/50 backdrop-blur-xl text-white transition-all duration-300 hover:border-pink-500/50">
//                             <CardHeader className="pb-2">
//                               <div className="flex items-center justify-between">
//                                 <div className="flex size-12 items-center justify-center rounded-2xl bg-pink-500/20">
//                                   {app.icon}
//                                 </div>
//                                 <Button
//                                   variant="ghost"
//                                   size="icon"
//                                   className="size-8 rounded-2xl text-pink-300 hover:bg-pink-500/20"
//                                 >
//                                   <Star className="size-4" />
//                                 </Button>
//                               </div>
//                             </CardHeader>
//                             <CardContent className="pb-2">
//                               <CardTitle className="text-lg">{app.name}</CardTitle>
//                               <CardDescription className="text-pink-300">{app.description}</CardDescription>
//                             </CardContent>
//                             <CardFooter className="flex items-center gap-2">
//                               {app.progress < 100 ? (
//                                 <div className="w-full space-y-2">
//                                   <Progress value={app.progress} className="h-2 rounded-xl bg-pink-500/20" />
//                                   <span className="text-sm text-pink-300">Downloading... {app.progress}%</span>
//                                 </div>
//                               ) : (
//                                 <>
//                                   <Button className="w-full rounded-2xl bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700">
//                                     Open
//                                   </Button>
//                                   <Button
//                                     size="icon"
//                                     variant="ghost"
//                                     className="rounded-2xl text-pink-300 hover:bg-pink-500/20"
//                                   >
//                                     <Trash className="size-4 text-pink-300" />
//                                   </Button>
//                                 </>
//                               )}
//                             </CardFooter>
//                           </Card>
//                         </motion.div>
//                       ))}
//                     </div>
//                   </section>
//                 </TabsContent>
//               </motion.div>
//             </AnimatePresence>
//           </Tabs>
//         </main>
//       </div>
//     </div>
//   )
// }














"use client"

import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  Bell,
  BookOpen,
  Heart,
  ChevronDown,
  Cloud,
  Crown,
  Download,
  Home,
  Menu,
  MessageSquare,
  PanelLeft,
  Plus,
  Search,
  Settings,
  Sparkles,
  Star,
  Trash,
  Users,
  X,
  MapPin,
  Trophy,
  Zap,
  Award,
  TrendingUp,
  BarChart3,
  Gamepad2,
  Shield,
  Sword,
  Clock,
} from "lucide-react"

import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar"
import { Badge } from "../ui/badge"
import { Button } from "../ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "../ui/card"
import { Input } from "../ui/input"
import { Progress } from "../ui/progress"
import { ScrollArea } from "../ui/scroll-area"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "../ui/tooltip"
import { cn } from "../lib/utils"

const apps = [
  {
    name: "Pokemon Voting",
    icon: <Trophy className="text-yellow-500" />,
    description: "Vote on Pokemon based on battle questions",
    category: "Voting",
    recent: true,
    new: false,
    progress: 100,
  },
  {
    name: "Pokedex",
    icon: <BookOpen className="text-blue-500" />,
    description: "Complete Pokemon encyclopedia and stats",
    category: "Reference",
    recent: true,
    new: false,
    progress: 100,
  },
  // {
  //   name: "Battle Arena",
  //   icon: <Sword className="text-red-500" />,
  //   description: "Pokemon battle simulator and predictor",
  //   category: "Battle",
  //   recent: true,
  //   new: false,
  //   progress: 100,
  // },
  // {
  //   name: "Type Matchups",
  //   icon: <Shield className="text-green-500" />,
  //   description: "Pokemon type effectiveness calculator",
  //   category: "Strategy",
  //   recent: false,
  //   new: false,
  //   progress: 100,
  // },
  // {
  //   name: "Move Database",
  //   icon: <Zap className="text-purple-500" />,
  //   description: "Complete database of Pokemon moves",
  //   category: "Reference",
  //   recent: false,
  //   new: false,
  //   progress: 100,
  // },
  // {
  //   name: "Team Builder",
  //   icon: <Users className="text-indigo-500" />,
  //   description: "Build and optimize your Pokemon team",
  //   category: "Strategy",
  //   recent: false,
  //   new: true,
  //   progress: 85,
  // },
  // {
  //   name: "Stat Calculator",
  //   icon: <BarChart3 className="text-orange-500" />,
  //   description: "Calculate Pokemon stats and IVs",
  //   category: "Tools",
  //   recent: false,
  //   new: false,
  //   progress: 100,
  // },
  // {
  //   name: "Evolution Tree",
  //   icon: <TrendingUp className="text-pink-500" />,
  //   description: "Pokemon evolution chains and requirements",
  //   category: "Reference",
  //   recent: false,
  //   new: false,
  //   progress: 100,
  // },
  // {
  //   name: "Breeding Guide",
  //   icon: <Heart className="text-rose-500" />,
  //   description: "Pokemon breeding mechanics and tips",
  //   category: "Guide",
  //   recent: false,
  //   new: true,
  //   progress: 70,
  // },
  // {
  //   name: "Shiny Hunter",
  //   icon: <Sparkles className="text-yellow-400" />,
  //   description: "Track shiny Pokemon encounters",
  //   category: "Collection",
  //   recent: false,
  //   new: true,
  //   progress: 60,
  // },
  // {
  //   name: "Region Guide",
  //   icon: <MapPin className="text-cyan-500" />,
  //   description: "Explore Pokemon regions and locations",
  //   category: "Guide",
  //   recent: false,
  //   new: false,
  //   progress: 100,
  // },
  // {
  //   name: "Competitive",
  //   icon: <Award className="text-gold-500" />,
  //   description: "Competitive Pokemon battle strategies",
  //   category: "Strategy",
  //   recent: false,
  //   new: false,
  //   progress: 100,
  // },
]

const projects = [
  // {
  //   name: "Summer Tournament",
  //   description: "Vote for the strongest summer Pokemon",
  //   progress: 75,
  //   dueDate: "June 15, 2025",
  //   members: 1247,
  //   votes: 15623,
  // },
  // {
  //   name: "Legendary Showdown",
  //   description: "Epic legendary Pokemon voting battle",
  //   progress: 60,
  //   dueDate: "February 14, 2025",
  //   members: 2156,
  //   votes: 28942,
  // },
  // {
  //   name: "Type Championship",
  //   description: "Vote for the best Pokemon by type",
  //   progress: 90,
  //   dueDate: "May 25, 2025",
  //   members: 892,
  //   votes: 12847,
  // },
  // {
  //   name: "Generation Battle",
  //   description: "Cross-generation Pokemon voting event",
  //   progress: 40,
  //   dueDate: "August 10, 2025",
  //   members: 1654,
  //   votes: 19283,
  // },
]

const tutorials = [
  // {
  //   title: "Pokemon Type Effectiveness",
  //   description: "Master type matchups and battle strategies",
  //   duration: "1h 45m",
  //   level: "Beginner",
  //   instructor: "Prof. Oak",
  //   category: "Battle",
  //   views: "124K",
  // },
  // {
  //   title: "Advanced Battle Mechanics",
  //   description: "Deep dive into Pokemon battle calculations",
  //   duration: "2h 20m",
  //   level: "Intermediate",
  //   instructor: "Champion Cynthia",
  //   category: "Strategy",
  //   views: "86K",
  // },
  // {
  //   title: "Competitive Team Building",
  //   description: "Build winning Pokemon teams for tournaments",
  //   duration: "3h 10m",
  //   level: "Advanced",
  //   instructor: "Elite Four Lance",
  //   category: "Competitive",
  //   views: "67K",
  // },
  // {
  //   title: "Pokemon Breeding Basics",
  //   description: "Learn the fundamentals of Pokemon breeding",
  //   duration: "1h 30m",
  //   level: "Beginner",
  //   instructor: "Daycare Couple",
  //   category: "Breeding",
  //   views: "45K",
  // },
  // {
  //   title: "Shiny Hunting Methods",
  //   description: "Techniques for finding shiny Pokemon",
  //   duration: "2h 05m",
  //   level: "Intermediate",
  //   instructor: "Shiny Hunter Red",
  //   category: "Collection",
  //   views: "92K",
  // },
]

const sidebarItems = [
  {
    title: "Home",
    icon: <Home />,
    isActive: true,
  },
  // {
  //   title: "Voting",
  //   icon: <Trophy />,
  //   badge: "3",
  //   items: [
  //     { title: "Active Battles", url: "#", badge: "3" },
  //     { title: "My Votes", url: "/leader" },
  //     { title: "Vote History", url: "#" },
  //     { title: "Tournaments", url: "#" },
  //   ],
  // },
  // {
  //   title: "Pokedex",
  //   icon: <BookOpen />,
  //   items: [
  //     { title: "All Pokemon", url: "#" },
  //     { title: "By Generation", url: "#" },
  //     { title: "By Type", url: "#" },
  //     { title: "Favorites", url: "#" },
  //   ],
  // },
  {
    title: "Leaderboard",
    icon: <Award />,
    badge: "New",
    items: [
      { title: "Global Rankings", url: "/leader" },
      // { title: "Type Leaders", url: "#" },
      // { title: "Recent Winners", url: "#" },
    ],
  },
  // {
  //   title: "Battle Tools",
  //   icon: <Gamepad2 />,
  //   items: [
  //     { title: "Type Calculator", url: "#" },
  //     { title: "Stat Calculator", url: "#" },
  //     { title: "Team Builder", url: "#" },
  //     { title: "Move Database", url: "#" },
  //   ],
  // },
  {
    title: "Community",
    icon: <Users />,
    items: [
      { title: "Discussion", url: "/chat" },
      // { title: "Strategies", url: "#" },
      { title: "Fan Art", url: "/art" },
      // { title: "Events", url: "#" },
    ],
  },
  // {
  //   title: "Premium",
  //   icon: <Crown />,
  //   items: [
      // { title: "Upgrade Plan", url: "#" },
      // { title: "Advanced Stats", url: "#" },
      // { title: "Priority Voting", url: "#" },
      // { title: "Exclusive Events", url: "#" },
    // ],
  // },
]

export default function Dashboard() {
  const [progress, setProgress] = useState(0)
  const [notifications, setNotifications] = useState(5)
  const [activeTab, setActiveTab] = useState("home")
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [expandedItems, setExpandedItems] = useState({})

  // Simulate progress loading
  useEffect(() => {
    const timer = setTimeout(() => setProgress(100), 1000)
    return () => clearTimeout(timer)
  }, [])

  const toggleExpanded = (title) => {
    setExpandedItems((prev) => ({
      ...prev,
      [title]: !prev[title],
    }))
  }

  const FloatingElements = () => (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute"
          initial={{
            x: Math.random() * (typeof window !== "undefined" ? window.innerWidth : 1200),
            y: (typeof window !== "undefined" ? window.innerHeight : 800) + 50,
            scale: Math.random() * 0.5 + 0.5,
          }}
          animate={{
            y: -50,
            x: Math.random() * (typeof window !== "undefined" ? window.innerWidth : 1200),
          }}
          transition={{
            duration: Math.random() * 15 + 20,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
            delay: Math.random() * 5,
          }}
        >
          {i % 3 === 0 && (
            <div className="w-6 h-6 rounded-full bg-gradient-to-br from-red-500 to-red-600 opacity-20 border-2 border-white/30" />
          )}
          {i % 3 === 1 && <Zap className="w-6 h-6 text-yellow-500/20" fill="currentColor" />}
          {i % 3 === 2 && <Sparkles className="w-6 h-6 text-blue-500/20" fill="currentColor" />}
        </motion.div>
      ))}
    </div>
  )

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-gray-900 via-blue-900/20 to-purple-900/20">
      <motion.div
        className="absolute inset-0 -z-10 opacity-30"
        animate={{
          background: [
            "radial-gradient(circle at 50% 50%, rgba(59, 130, 246, 0.3) 0%, rgba(147, 51, 234, 0.3) 50%, rgba(0, 0, 0, 0) 100%)",
            "radial-gradient(circle at 30% 70%, rgba(234, 179, 8, 0.3) 0%, rgba(239, 68, 68, 0.3) 50%, rgba(0, 0, 0, 0) 100%)",
            "radial-gradient(circle at 70% 30%, rgba(16, 185, 129, 0.3) 0%, rgba(139, 92, 246, 0.3) 50%, rgba(0, 0, 0, 0) 100%)",
            "radial-gradient(circle at 50% 50%, rgba(59, 130, 246, 0.3) 0%, rgba(147, 51, 234, 0.3) 50%, rgba(0, 0, 0, 0) 100%)",
          ],
        }}
        transition={{ duration: 20, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
      />

      <FloatingElements />

      {/* Mobile menu overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-black/50 md:hidden" onClick={() => setMobileMenuOpen(false)} />
      )}

      <div
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-64 transform bg-gray-900/95 backdrop-blur-xl border-r border-blue-500/20 transition-transform duration-300 ease-in-out md:hidden",
          mobileMenuOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between p-4">
            <div className="flex items-center gap-3">
              <div className="flex aspect-square size-10 items-center justify-center rounded-2xl bg-gradient-to-br from-red-500 to-blue-600 text-white">
                {/* <div className="w-6 h-6 rounded-full bg-white/90 border-2 border-gray-800 relative">
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-gray-800"></div>
                </div> */}
                <img 
                    src="/R.png" 
                    alt="Pokeball" 
                    className="w-6 h-6 rounded-full object-cover" 
                  />
              </div>
              <div>
                <h2 className="font-semibold text-white">PokeVote</h2>
                <p className="text-xs text-blue-300">Pokemon Voting Hub</p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setMobileMenuOpen(false)}
              className="text-white hover:bg-blue-500/20"
            >
              <X className="h-5 w-5" />
            </Button>
          </div>

          {/* <div className="px-3 py-2">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-blue-300" />
              {/* <Input
                type="search"
                placeholder="Search Pokemon..."
                className="w-full rounded-2xl bg-gray-800/50 border-blue-500/20 text-white placeholder:text-blue-300/50 pl-9 pr-4 py-2"
              /> 
            </div>
          </div> */}

          <ScrollArea className="flex-1 px-3 py-2">
            <div className="space-y-1">
              {sidebarItems.map((item) => (
                <div key={item.title} className="mb-1">
                  <button
                    className={cn(
                      "flex w-full items-center justify-between rounded-2xl px-3 py-2 text-sm font-medium transition-colors",
                      item.isActive
                        ? "bg-gradient-to-r from-blue-500/20 to-purple-500/20 text-blue-300 border border-blue-500/30"
                        : "text-gray-300 hover:bg-blue-500/10 hover:text-blue-300",
                    )}
                    onClick={() => item.items && toggleExpanded(item.title)}
                  >
                    <div className="flex items-center gap-3">
                      {item.icon}
                      <span>{item.title}</span>
                    </div>
                    {item.badge && (
                      <Badge
                        variant="outline"
                        className="ml-auto rounded-full px-2 py-0.5 text-xs bg-blue-500/20 text-blue-300 border-blue-500/30"
                      >
                        {item.badge}
                      </Badge>
                    )}
                    {item.items && (
                      <ChevronDown
                        className={cn(
                          "ml-2 h-4 w-4 transition-transform",
                          expandedItems[item.title] ? "rotate-180" : "",
                        )}
                      />
                    )}
                  </button>

                  {item.items && expandedItems[item.title] && (
                    <div className="mt-1 ml-6 space-y-1 border-l pl-3">
                      {item.items.map((subItem) => (
                        <a
                          key={subItem.title}
                          href={subItem.url}
                          className="flex items-center justify-between rounded-2xl px-3 py-2 text-sm hover:bg-blue-500/10 text-gray-300 hover:text-blue-300"
                        >
                          {subItem.title}
                          {subItem.badge && (
                            <Badge
                              variant="outline"
                              className="ml-auto rounded-full px-2 py-0.5 text-xs bg-blue-500/20 text-blue-300 border-blue-500/30"
                            >
                              {subItem.badge}
                            </Badge>
                          )}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </ScrollArea>

          <div className="border-t p-3">
            <div className="space-y-1">
              {/* <button className="flex w-full items-center gap-3 rounded-2xl px-3 py-2 text-sm font-medium hover:bg-blue-500/10 text-gray-300 hover:text-blue-300">
                <Settings className="h-5 w-5 text-blue-300" />
                <span>Settings</span>
              </button> */}
              <button className="flex w-full items-center justify-between rounded-2xl px-3 py-2 text-sm font-medium hover:bg-blue-500/10 text-gray-300 hover:text-blue-300">
                <div className="flex items-center gap-3">
                  <Avatar className="h-6 w-6">
                    <AvatarImage src="/placeholder.svg?height=32&width=32" alt="User" />
                    <AvatarFallback>PT</AvatarFallback>
                  </Avatar>
                  <span>Pokemon Trainer</span>
                </div>
                <Badge variant="outline" className="ml-auto bg-blue-500/20 text-blue-300 border-blue-500/30">
                  Master
                </Badge>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div
        className={cn(
          "fixed inset-y-0 left-0 z-30 hidden w-64 transform border-r border-blue-500/20 bg-gray-900/95 backdrop-blur-xl transition-transform duration-300 ease-in-out md:block",
          sidebarOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex h-full flex-col">
          <div className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex aspect-square size-10 items-center justify-center rounded-2xl bg-gradient-to-br from-red-500 to-blue-600 text-white">
                {/* <div className="w-6 h-6 rounded-full bg-white/90 border-2 border-gray-800 relative">
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-gray-800"></div>
                </div> */}
                 <img 
                    src="/R.png" 
                    alt="Pokeball" 
                    className="w-6 h-6 rounded-full object-cover" 
                  />
              </div>
              <div>
                <h2 className="font-semibold text-white">PokeVote</h2>
                <p className="text-xs text-blue-300">Pokemon Voting Hub</p>
              </div>
            </div>
          </div>

          {/* <div className="px-3 py-2">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-blue-300" />
              <Input
                type="search"
                placeholder="Search Pokemon..."
                className="w-full rounded-2xl bg-gray-800/50 border-blue-500/20 text-white placeholder:text-blue-300/50 pl-9 pr-4 py-2"
              />
            </div>
          </div> */}

          <ScrollArea className="flex-1 px-3 py-2">
            <div className="space-y-1">
              {sidebarItems.map((item) => (
                <div key={item.title} className="mb-1">
                  <button
                    className={cn(
                      "flex w-full items-center justify-between rounded-2xl px-3 py-2 text-sm font-medium transition-colors",
                      item.isActive
                        ? "bg-gradient-to-r from-blue-500/20 to-purple-500/20 text-blue-300 border border-blue-500/30"
                        : "text-gray-300 hover:bg-blue-500/10 hover:text-blue-300",
                    )}
                    onClick={() => item.items && toggleExpanded(item.title)}
                  >
                    <div className="flex items-center gap-3">
                      {item.icon}
                      <span>{item.title}</span>
                    </div>
                    {item.badge && (
                      <Badge
                        variant="outline"
                        className="ml-auto rounded-full px-2 py-0.5 text-xs bg-blue-500/20 text-blue-300 border-blue-500/30"
                      >
                        {item.badge}
                      </Badge>
                    )}
                    {item.items && (
                      <ChevronDown
                        className={cn(
                          "ml-2 h-4 w-4 transition-transform",
                          expandedItems[item.title] ? "rotate-180" : "",
                        )}
                      />
                    )}
                  </button>

                  {item.items && expandedItems[item.title] && (
                    <div className="mt-1 ml-6 space-y-1 border-l pl-3">
                      {item.items.map((subItem) => (
                        <a
                          key={subItem.title}
                          href={subItem.url}
                          className="flex items-center justify-between rounded-2xl px-3 py-2 text-sm hover:bg-blue-500/10 text-gray-300 hover:text-blue-300"
                        >
                          {subItem.title}
                          {subItem.badge && (
                            <Badge
                              variant="outline"
                              className="ml-auto rounded-full px-2 py-0.5 text-xs bg-blue-500/20 text-blue-300 border-blue-500/30"
                            >
                              {subItem.badge}
                            </Badge>
                          )}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </ScrollArea>

          <div className="border-t p-3">
            <div className="space-y-1">
              {/* <button className="flex w-full items-center gap-3 rounded-2xl px-3 py-2 text-sm font-medium hover:bg-blue-500/10 text-gray-300 hover:text-blue-300">
                <Settings className="h-5 w-5 text-blue-300" />
                <span>Settings</span>
              </button> */}
              <button className="flex w-full items-center justify-between rounded-2xl px-3 py-2 text-sm font-medium hover:bg-blue-500/10 text-gray-300 hover:text-blue-300">
                <div className="flex items-center gap-3">
                  <Avatar className="h-6 w-6">
                    <AvatarImage src="/placeholder.svg?height=32&width=32" alt="User" />
                    <AvatarFallback>PT</AvatarFallback>
                  </Avatar>
                  <span>Pokemon Trainer</span>
                </div>
                <Badge variant="outline" className="ml-auto bg-blue-500/20 text-blue-300 border-blue-500/30">
                  Master
                </Badge>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className={cn("min-h-screen transition-all duration-300 ease-in-out", sidebarOpen ? "md:pl-64" : "md:pl-0")}>
        <header className="sticky top-0 z-10 flex h-16 items-center gap-3 border-b border-blue-500/20 bg-gray-900/95 backdrop-blur-xl px-4">
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden text-white hover:bg-blue-500/20"
            onClick={() => setMobileMenuOpen(true)}
          >
            <Menu className="h-5 w-5" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="hidden md:flex text-white hover:bg-blue-500/20"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            <PanelLeft className="h-5 w-5" />
          </Button>
          <div className="flex flex-1 items-center justify-between">
            <h1 className="text-xl font-semibold text-white">PokeVote Dashboard</h1>
            <div className="flex items-center gap-3">
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    {/* <Button variant="ghost" size="icon" className="rounded-2xl text-white hover:bg-blue-500/20">
                      <Cloud className="h-5 w-5" />
                    </Button> */}
                  </TooltipTrigger>
                  {/* <TooltipContent>Cloud Storage</TooltipContent> */}
                </Tooltip>
              </TooltipProvider>

              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="ghost" size="icon" className="rounded-2xl text-white hover:bg-blue-500/20">
                      <MessageSquare className="h-5 w-5" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>Messages</TooltipContent>
                </Tooltip>
              </TooltipProvider>

              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="rounded-2xl relative text-white hover:bg-blue-500/20"
                    >
                      <Bell className="h-5 w-5" />
                      {notifications > 0 && (
                        <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs text-white">
                          {notifications}
                        </span>
                      )}
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>Notifications</TooltipContent>
                </Tooltip>
              </TooltipProvider>

              <Avatar className="h-9 w-9 border-2 border-blue-500">
                <AvatarImage src="/placeholder.svg?height=40&width=40" alt="User" />
                <AvatarFallback>PT</AvatarFallback>
              </Avatar>
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 md:p-6">
          <Tabs defaultValue="home" value={activeTab} onValueChange={setActiveTab} className="w-full">
            <div className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <TabsList className="grid w-full max-w-[600px] grid-cols-5 rounded-2xl p-1 bg-gray-800/50 border border-blue-500/20">
                <TabsTrigger
                  value="home"
                  className="rounded-xl text-blue-300 data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-purple-500 data-[state=active]:text-white hover:text-blue-200"
                >
                  Home
                </TabsTrigger>
                {/* <TabsTrigger
                  value="apps"
                  className="rounded-xl text-blue-300 data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-purple-500 data-[state=active]:text-white hover:text-blue-200"
                >
                  Tools
                </TabsTrigger> */}
                <TabsTrigger
                  value="files"
                  className="rounded-xl text-blue-300 data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-purple-500 data-[state=active]:text-white hover:text-blue-200"
                >
                  Pokedex
                </TabsTrigger>
                <TabsTrigger
                  value="projects"
                  className="rounded-xl text-blue-300 data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-purple-500 data-[state=active]:text-white hover:text-blue-200"
                >
                  Voting
                </TabsTrigger>
                <TabsTrigger
                  value="learn"
                  className="rounded-xl text-blue-300 data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-purple-500 data-[state=active]:text-white hover:text-blue-200"
                >
                  Learn
                </TabsTrigger>
              </TabsList>
              <div className="hidden md:flex gap-2">
                {/* <Button
                  variant="outline"
                  className="rounded-2xl bg-transparent border-blue-500/30 text-blue-300 hover:bg-blue-500/10"
                >
                  <Download className="mr-2 h-4 w-4" />
                  Get Premium
                </Button> */}
                {/* <Button className="rounded-2xl bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700">
                  <Plus className="mr-2 h-4 w-4" />
                  Start Voting
                </Button> */}
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                <TabsContent value="home" className="mt-0 space-y-8">
                  <section>
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5 }}
                      className="overflow-hidden rounded-3xl bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 p-8 text-white relative"
                    >
                      <div className="absolute inset-0 bg-black/20" />
                      <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                        <div className="space-y-4">
                          <Badge className="rounded-xl bg-white/20 text-white hover:bg-white/30">Master Trainer</Badge>
                          <h2 className="text-3xl font-bold">Welcome to Pokemon Voting Arena</h2>
                          <p className="max-w-[600px] text-white/80">
                            Vote on epic Pokemon battles, explore the complete Pokedex, and discover which Pokemon reign
                            supreme in our community-driven tournaments.
                          </p>
                          <div className="flex flex-wrap gap-3">
                            <Button className="rounded-2xl bg-white text-blue-600 hover:bg-white/90">
                              Start Voting
                            </Button>
                            <Button
                              variant="outline"
                              className="rounded-2xl border-white bg-transparent text-white hover:bg-white/10"
                            >
                              Explore Pokedex
                            </Button>
                          </div>
                        </div>
                        <div className="hidden lg:block">
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 30, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                            className="relative h-40 w-40"
                          >
                            <div className="absolute inset-0 rounded-full bg-white/10 backdrop-blur-md" />
                            <div className="absolute inset-4 rounded-full bg-white/20 flex items-center justify-center">
                              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-red-500 to-blue-600 border-4 border-white relative">
                                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-white border-2 border-gray-800"></div>
                              </div>
                            </div>
                          </motion.div>
                        </div>
                      </div>
                    </motion.div>
                  </section>

                  <section className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h2 className="text-2xl font-semibold text-white">Pokemon Tools</h2>
                      <Button variant="ghost" className="rounded-2xl text-blue-300 hover:text-blue-200">
                        View All
                      </Button>
                    </div>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                      {apps.map((app) => (
                        <motion.div key={app.name} whileHover={{ scale: 1.02, y: -5 }} whileTap={{ scale: 0.98 }}>
                          <Card className="rounded-3xl border-2 border-blue-500/20 bg-gray-800/50 backdrop-blur-xl text-white transition-all duration-300 hover:border-blue-500/50">
                            <CardHeader className="pb-2">
                              <div className="flex items-center justify-between">
                                <div className="flex size-12 items-center justify-center rounded-2xl bg-blue-500/20">
                                  {app.icon}
                                </div>
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  className="size-8 rounded-2xl text-blue-300 hover:bg-blue-500/20"
                                >
                                  <Star className="size-4" />
                                </Button>
                              </div>
                            </CardHeader>
                            <CardContent className="pb-2">
                              <CardTitle className="text-lg">{app.name}</CardTitle>
                              <CardDescription className="text-blue-300">{app.description}</CardDescription>
                            </CardContent>
                            <CardFooter className="flex items-center gap-2">
                              {app.progress < 100 ? (
                                <div className="w-full space-y-2">
                                  <Progress value={app.progress} className="h-2 rounded-xl bg-blue-500/20" />
                                  <span className="text-sm text-blue-300">Loading... {app.progress}%</span>
                                </div>
                              ) : (
                                <>
                                  <Button className="w-full rounded-2xl bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700">
                                    Open
                                  </Button>
                                  <Button
                                    size="icon"
                                    variant="ghost"
                                    className="rounded-2xl text-blue-300 hover:bg-blue-500/20"
                                  >
                                    <Trash className="size-4 text-blue-300" />
                                  </Button>
                                </>
                              )}
                            </CardFooter>
                          </Card>
                        </motion.div>
                      ))}
                    </div>
                  </section>
{/* 
                  <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                    <section className="space-y-4">
                      <div className="flex items-center justify-between">
                        <h2 className="text-2xl font-semibold text-white">Active Tournaments</h2>
                        <Button variant="ghost" className="rounded-2xl text-blue-300 hover:text-blue-200">
                          View All
                        </Button>
                      </div>
                      <div className="rounded-3xl border border-blue-500/20 bg-gray-800/50 backdrop-blur-xl">
                        <div className="grid grid-cols-1 divide-y divide-blue-500/20">
                          {projects.slice(0, 3).map((project) => (
                            <motion.div
                              key={project.name}
                              whileHover={{ backgroundColor: "rgba(59, 130, 246, 0.05)" }}
                              className="p-4"
                            >
                              <div className="mb-2 flex items-center justify-between">
                                <h3 className="font-medium text-white">{project.name}</h3>
                                <Badge
                                  variant="outline"
                                  className="rounded-xl bg-blue-500/20 text-blue-300 border-blue-500/30"
                                >
                                  Ends {project.dueDate}
                                </Badge>
                              </div>
                              <p className="mb-3 text-sm text-blue-300">{project.description}</p>
                              <div className="space-y-2">
                                <div className="flex items-center justify-between text-sm">
                                  <span className="text-blue-300">Progress</span>
                                  <span className="text-blue-300">{project.progress}%</span>
                                </div>
                                <Progress value={project.progress} className="h-2 rounded-xl bg-blue-500/20" />
                              </div>
                              <div className="mt-3 flex items-center justify-between text-sm text-blue-300">
                                <div className="flex items-center">
                                  <Users className="mr-1 size-4" />
                                  {project.members} participants
                                </div>
                                <div className="flex items-center">
                                  <Trophy className="mr-1 size-4" />
                                  {project.votes} votes
                                </div>
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      </div>
                    </section>
                  </div> */}
                </TabsContent>

                <TabsContent value="apps" className="mt-0 space-y-8">
                  <section>
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5 }}
                      className="overflow-hidden rounded-3xl bg-gradient-to-r from-pink-600 via-red-600 to-orange-600 p-8 text-white"
                    >
                      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                        <div className="space-y-2">
                          <h2 className="text-3xl font-bold">Creative Apps Collection</h2>
                          <p className="max-w-[600px] text-white/80">
                            Discover our full suite of professional design and creative applications.
                          </p>
                        </div>
                        <Button className="w-fit rounded-2xl bg-white text-red-700 hover:bg-white/90">
                          <Download className="mr-2 size-4" />
                          Install Desktop App
                        </Button>
                      </div>
                    </motion.div>
                  </section>

                  <div className="mb-6 flex flex-wrap gap-3">
                    <Button
                      variant="outline"
                      className="rounded-2xl bg-transparent text-pink-300 border-pink-500/30 hover:bg-pink-500/10"
                    >
                      All Categories
                    </Button>
                    <Button
                      variant="outline"
                      className="rounded-2xl bg-transparent text-pink-300 border-pink-500/30 hover:bg-pink-500/10"
                    >
                      Creative
                    </Button>
                    <Button
                      variant="outline"
                      className="rounded-2xl bg-transparent text-pink-300 border-pink-500/30 hover:bg-pink-500/10"
                    >
                      Design
                    </Button>
                    <Button
                      variant="outline"
                      className="rounded-2xl bg-transparent text-pink-300 border-pink-500/30 hover:bg-pink-500/10"
                    >
                      Video
                    </Button>
                    <Button
                      variant="outline"
                      className="rounded-2xl bg-transparent text-pink-300 border-pink-500/30 hover:bg-pink-500/10"
                    >
                      Photography
                    </Button>
                    <Button
                      variant="outline"
                      className="rounded-2xl bg-transparent text-pink-300 border-pink-500/30 hover:bg-pink-500/10"
                    >
                      3D
                    </Button>
                    <Button
                      variant="outline"
                      className="rounded-2xl bg-transparent text-pink-300 border-pink-500/30 hover:bg-pink-500/10"
                    >
                      Web
                    </Button>
                  </div>

                  <section className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h2 className="text-2xl font-semibold text-white">Featured Apps</h2>
                      <Button variant="ghost" className="rounded-2xl text-pink-300 hover:text-pink-200">
                        View All
                      </Button>
                    </div>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                      {apps.map((app) => (
                        <motion.div key={app.name} whileHover={{ scale: 1.02, y: -5 }} whileTap={{ scale: 0.98 }}>
                          <Card className="rounded-3xl border-2 border-pink-500/20 bg-gray-800/50 backdrop-blur-xl text-white transition-all duration-300 hover:border-pink-500/50">
                            <CardHeader className="pb-2">
                              <div className="flex items-center justify-between">
                                <div className="flex size-12 items-center justify-center rounded-2xl bg-pink-500/20">
                                  {app.icon}
                                </div>
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  className="size-8 rounded-2xl text-pink-300 hover:bg-pink-500/20"
                                >
                                  <Star className="size-4" />
                                </Button>
                              </div>
                            </CardHeader>
                            <CardContent className="pb-2">
                              <CardTitle className="text-lg">{app.name}</CardTitle>
                              <CardDescription className="text-pink-300">{app.description}</CardDescription>
                            </CardContent>
                            <CardFooter className="flex items-center gap-2">
                              {app.progress < 100 ? (
                                <div className="w-full space-y-2">
                                  <Progress value={app.progress} className="h-2 rounded-xl bg-pink-500/20" />
                                  <span className="text-sm text-pink-300">Downloading... {app.progress}%</span>
                                </div>
                              ) : (
                                <>
                                  <Button className="w-full rounded-2xl bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700">
                                    Open
                                  </Button>
                                  <Button
                                    size="icon"
                                    variant="ghost"
                                    className="rounded-2xl text-pink-300 hover:bg-pink-500/20"
                                  >
                                    <Trash className="size-4 text-pink-300" />
                                  </Button>
                                </>
                              )}
                            </CardFooter>
                          </Card>
                        </motion.div>
                      ))}
                    </div>
                  </section>
                </TabsContent>

                <TabsContent value="files" className="mt-0 space-y-8">
                  <section>
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5 }}
                      className="overflow-hidden rounded-3xl bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 p-8 text-white"
                    >
                      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                        <div className="space-y-2">
                          <h2 className="text-3xl font-bold">Your Pokedex</h2>
                          <p className="max-w-[600px] text-white/80">
                            Explore every Pokemon, their stats, abilities, and evolution lines.
                          </p>
                        </div>
                        <Button className="w-fit rounded-2xl bg-white text-purple-700 hover:bg-white/90">
                          <Search className="mr-2 size-4" />
                          Search Pokedex
                        </Button>
                      </div>
                    </motion.div>
                  </section>
                  <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                    <section className="space-y-4">
                      <div className="flex items-center justify-between">
                        <h2 className="text-2xl font-semibold text-white">Featured Pokemon</h2>
                        <Button variant="ghost" className="rounded-2xl text-blue-300 hover:text-blue-200">
                          View All
                        </Button>
                      </div>
                      <div className="rounded-3xl border border-blue-500/20 bg-gray-800/50 backdrop-blur-xl">
                        <div className="grid grid-cols-1 divide-y divide-blue-500/20">
                          {tutorials.slice(0, 3).map((tutorial) => (
                            <motion.div
                              key={tutorial.title}
                              whileHover={{ backgroundColor: "rgba(59, 130, 246, 0.05)" }}
                              className="p-4"
                            >
                              <div className="mb-2 flex items-center justify-between">
                                <h3 className="font-medium text-white">{tutorial.title}</h3>
                                <Badge
                                  variant="outline"
                                  className="rounded-xl bg-blue-500/20 text-blue-300 border-blue-500/30"
                                >
                                  {tutorial.level}
                                </Badge>
                              </div>
                              <p className="mb-3 text-sm text-blue-300">{tutorial.description}</p>
                              <div className="flex items-center justify-between text-sm text-blue-300">
                                <div className="flex items-center">
                                  <Users className="mr-1 size-4" />
                                  {tutorial.views} views
                                </div>
                                <div className="flex items-center">
                                  <Clock className="mr-1 size-4" />
                                  {tutorial.duration}
                                </div>
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      </div>
                    </section>
                  </div>
                </TabsContent>

                <TabsContent value="projects" className="mt-0 space-y-8">
                  <section>
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5 }}
                      className="overflow-hidden rounded-3xl bg-gradient-to-r from-yellow-500 via-orange-500 to-red-500 p-8 text-white"
                    >
                      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                        <div className="space-y-2">
                          <h2 className="text-3xl font-bold">Pokemon Voting Battles</h2>
                          <p className="max-w-[600px] text-white/80">
                            Participate in ongoing voting battles and tournaments to determine the strongest Pokemon.
                          </p>
                        </div>
                        <Button className="w-fit rounded-2xl bg-white text-yellow-700 hover:bg-white/90">
                          <Trophy className="mr-2 size-4" />
                          Join a Tournament
                        </Button>
                      </div>
                    </motion.div>
                  </section>
                  <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                    <section className="space-y-4">
                      <div className="flex items-center justify-between">
                        <h2 className="text-2xl font-semibold text-white">Active Voting Events</h2>
                        <Button variant="ghost" className="rounded-2xl text-blue-300 hover:text-blue-200">
                          View All
                        </Button>
                      </div>
                      <div className="rounded-3xl border border-blue-500/20 bg-gray-800/50 backdrop-blur-xl">
                        <div className="grid grid-cols-1 divide-y divide-blue-500/20">
                          {projects.map((project) => (
                            <motion.div
                              key={project.name}
                              whileHover={{ backgroundColor: "rgba(59, 130, 246, 0.05)" }}
                              className="p-4"
                            >
                              <div className="mb-2 flex items-center justify-between">
                                <h3 className="font-medium text-white">{project.name}</h3>
                                <Badge
                                  variant="outline"
                                  className="rounded-xl bg-blue-500/20 text-blue-300 border-blue-500/30"
                                >
                                  Ends {project.dueDate}
                                </Badge>
                              </div>
                              <p className="mb-3 text-sm text-blue-300">{project.description}</p>
                              <div className="space-y-2">
                                <div className="flex items-center justify-between text-sm">
                                  <span className="text-blue-300">Progress</span>
                                  <span className="text-blue-300">{project.progress}%</span>
                                </div>
                                <Progress value={project.progress} className="h-2 rounded-xl bg-blue-500/20" />
                              </div>
                              <div className="mt-3 flex items-center justify-between text-sm text-blue-300">
                                <div className="flex items-center">
                                  <Users className="mr-1 size-4" />
                                  {project.members} participants
                                </div>
                                <div className="flex items-center">
                                  <Trophy className="mr-1 size-4" />
                                  {project.votes} votes
                                </div>
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      </div>
                    </section>
                  </div>
                </TabsContent>

                <TabsContent value="learn" className="mt-0 space-y-8">
                  <section>
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5 }}
                      className="overflow-hidden rounded-3xl bg-gradient-to-r from-green-600 via-teal-600 to-blue-600 p-8 text-white"
                    >
                      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                        <div className="space-y-2">
                          <h2 className="text-3xl font-bold">Pokemon Learning Center</h2>
                          <p className="max-w-[600px] text-white/80">
                            Master Pokemon strategies, mechanics, and lore with our comprehensive tutorials.
                          </p>
                        </div>
                        <Button className="w-fit rounded-2xl bg-white text-green-700 hover:bg-white/90">
                          <BookOpen className="mr-2 size-4" />
                          Explore Tutorials
                        </Button>
                      </div>
                    </motion.div>
                  </section>
                  <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                    <section className="space-y-4">
                      <div className="flex items-center justify-between">
                        <h2 className="text-2xl font-semibold text-white">Featured Tutorials</h2>
                        <Button variant="ghost" className="rounded-2xl text-blue-300 hover:text-blue-200">
                          View All
                        </Button>
                      </div>
                      <div className="rounded-3xl border border-blue-500/20 bg-gray-800/50 backdrop-blur-xl">
                        <div className="grid grid-cols-1 divide-y divide-blue-500/20">
                          {tutorials.map((tutorial) => (
                            <motion.div
                              key={tutorial.title}
                              whileHover={{ backgroundColor: "rgba(59, 130, 246, 0.05)" }}
                              className="p-4"
                            >
                              <div className="mb-2 flex items-center justify-between">
                                <h3 className="font-medium text-white">{tutorial.title}</h3>
                                <Badge
                                  variant="outline"
                                  className="rounded-xl bg-blue-500/20 text-blue-300 border-blue-500/30"
                                >
                                  {tutorial.level}
                                </Badge>
                              </div>
                              <p className="mb-3 text-sm text-blue-300">{tutorial.description}</p>
                              <div className="flex items-center justify-between text-sm text-blue-300">
                                <div className="flex items-center">
                                  <Users className="mr-1 size-4" />
                                  {tutorial.views} views
                                </div>
                                <div className="flex items-center">
                                  <Clock className="mr-1 size-4" />
                                  {tutorial.duration}
                                </div>
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      </div>
                    </section>
                  </div>
                </TabsContent>
              </motion.div>
            </AnimatePresence>
          </Tabs>
        </main>
      </div>
    </div>
  )
}
