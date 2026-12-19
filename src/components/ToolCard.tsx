import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowUpRight, type LucideIcon, Zap } from "lucide-react";

type ToolMeta = {
  title: string;
  path: string;
  description: string;
  icon: LucideIcon;
  accent: string;
  premium?: boolean;
  popular?: boolean;
  badge?: string;
  category?: string;
};

type ToolCardProps = {
  tool: ToolMeta;
};

// Tool-specific preview components
const PromptVariableExtractorPreview = () => (
  <div className="space-y-2 text-[11px] font-mono">
    <div className="text-amber-300">Input:</div>
    <div className="text-slate-400">Generate {'{tone}'} summary</div>
    <div className="text-emerald-400 mt-2">Output:</div>
    <div className="text-slate-300">• tone<br/>• summary</div>
  </div>
);
const JsonSchemaGeneratorPreview = () => (
  <div className="space-y-1.5 text-[11px] font-mono">
    <div className="text-amber-300">Input:</div>
    <div className="text-slate-400">{`{ "name": "Alex", "age": 28 }`}</div>
    <div className="text-emerald-400 mt-2">Schema:</div>
    <div className="text-slate-300">{`"properties": {`}<br/>{`  "name": "string"`}<br/>{`}`}</div>
  </div>
);
const JsonValidatorPreview = () => (
  <div className="space-y-2 text-[11px]">
    <div className="flex items-center gap-2"><div className="h-1.5 w-1.5 rounded-full bg-emerald-400" /><span className="text-emerald-400">Valid JSON</span></div>
    <div className="flex items-center gap-2"><div className="h-1.5 w-1.5 rounded-full bg-slate-600" /><span className="text-slate-400">Schema match</span></div>
    <div className="flex items-center gap-2"><div className="h-1.5 w-1.5 rounded-full bg-emerald-400" /><span className="text-emerald-400">All fields</span></div>
  </div>
);
const PromptFormatterPreview = () => (
  <div className="space-y-1.5 text-[10px]">
    <div className="text-amber-300 font-semibold">Structured Output:</div>
    <div className="space-y-1 text-slate-300 font-mono"><div>1. Objective</div><div>2. Context</div><div>3. Format</div></div>
  </div>
);
const PromptCleanerPreview = () => (
  <div className="space-y-2 text-[10px]">
    <div className="flex items-center gap-2"><div className="h-1.5 w-1.5 rounded-full bg-red-400" /><span className="text-red-400">Remove noise</span></div>
    <div className="flex items-center gap-2"><div className="h-1.5 w-1.5 rounded-full bg-yellow-400" /><span className="text-yellow-400">Fix spacing</span></div>
    <div className="flex items-center gap-2"><div className="h-1.5 w-1.5 rounded-full bg-emerald-400" /><span className="text-emerald-400">Polish text</span></div>
  </div>
);
const TokenEstimatorPreview = () => (
  <div className="space-y-2 text-[11px]">
    <div className="flex justify-between"><span className="text-slate-400">Characters:</span><span className="text-amber-300 font-semibold">2,048</span></div>
    <div className="flex justify-between"><span className="text-slate-400">Words:</span><span className="text-amber-300 font-semibold">256</span></div>
    <div className="flex justify-between"><span className="text-slate-400">Tokens:</span><span className="text-amber-300 font-semibold">512</span></div>
  </div>
);
const AdvancedOptimizerPreview = () => (
  <div className="space-y-2 text-[10px]">
    <div className="flex items-center gap-2"><Zap className="h-3 w-3 text-yellow-400" /><span className="text-yellow-300">Premium</span></div>
    <div className="text-slate-400">AI-powered optimization</div>
  </div>
);

type ToolBadgeProps = {
  type: "free" | "popular" | "advanced" | "category";
  category?: string;
};

const ToolBadge = ({ type, category }: ToolBadgeProps) => {
  const categoryNames: Record<string, string> = {
    writing: "Writing & Content",
    coding: "Development & Code",
    marketing: "Marketing & Sales",
    business: "Business & Strategy",
    creative: "Creative & Design",
  };
  const badges = {
    free: { bg: "bg-emerald-500/10", border: "border-emerald-400/20", text: "text-emerald-300", label: "Free" },
    popular: { bg: "bg-sky-500/10", border: "border-sky-400/20", text: "text-sky-300", label: "Popular" },
    advanced: { bg: "bg-amber-500/10", border: "border-amber-400/20", text: "text-amber-200", label: "Premium" },
    category: { bg: "bg-white/[0.04]", border: "border-white/10", text: "text-slate-300", label: categoryNames[category ?? ""] || category || "Tool" },
  };
  const badge = badges[type];
  return (
    <span className={`rounded-full border ${badge.border} ${badge.bg} px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider ${badge.text}`}>
      {badge.label}
    </span>
  );
};

export default function ToolCard({ tool }: { tool: ToolMeta }) {
  const Icon = tool.icon;
  const isPremium = tool.premium;
  const category = tool.category;

  const getPreviewComponent = () => {
    switch (tool.path) {
      case "/tools/prompt-variable-extractor": return <PromptVariableExtractorPreview />;
      case "/tools/json-schema-generator": return <JsonSchemaGeneratorPreview />;
      case "/tools/json-validator": return <JsonValidatorPreview />;
      case "/tools/prompt-formatter": return <PromptFormatterPreview />;
      case "/tools/prompt-cleaner": return <PromptCleanerPreview />;
      case "/tools/token-estimator": return <TokenEstimatorPreview />;
      case "/tools/advanced-prompt-optimizer": return <AdvancedOptimizerPreview />;
      default: return null;
    }
  };

  const getBadgeType = (): "free" | "popular" | "advanced" | "category" | null => {
    if (tool.popular) return "popular";
    if (isPremium) return "advanced";
    if (category) return "category";
    return "free";
  };

  return (
    <motion.div
      whileHover={{ y: -5 }}
      transition={{ type: "spring", stiffness: 220, damping: 22 }}
      className="group relative h-full"
    >
      <Link
        to={tool.path}
        className={`relative block h-full overflow-hidden rounded-2xl p-6 shadow-lg transition-all duration-300 hover:shadow-xl ${
          isPremium
            ? "card-featured-premium"
            : "card-premium"
        } group-hover:border-white/20`}
      >
        <div className="relative z-10 flex h-full flex-col space-y-4">
          {/* Top Row: Icon + Badge */}
          <div className="flex items-start justify-between">
            <div className="mb-1 flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] transition-colors group-hover:border-amber-300/30">
              <Icon className="h-6 w-6 text-amber-200 transition-colors group-hover:text-amber-100" aria-hidden="true" />
            </div>
            {getBadgeType() !== "free" && <ToolBadge type={getBadgeType()!} category={category} />}
          </div>

          {/* Title */}
          <h3 className="mb-1 font-headline text-lg font-semibold tracking-tight text-white">
            {tool.title}
          </h3>

          {/* Description */}
          <p className="mb-2 flex-1 text-sm leading-6 text-slate-400">
            {tool.description}
          </p>

          {/* Tool Preview */}
          {(() => { const preview = getPreviewComponent(); return preview ? (
            <div className="break-words rounded-xl border border-white/10 bg-black/10 p-4">
              {preview}
            </div>
          ) : null; })()}

          {/* Bottom */}
          <div className="card-divider !my-0" />

          <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              <span className="text-xs font-medium text-slate-500">
                {isPremium ? "Premium Tool" : "Ready to use"}
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-sm font-semibold text-amber-400 group-hover:text-amber-300 transition-colors">
              <span>Explore</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </div>
          </div>

        </div>
      </Link>
    </motion.div>
  );
}
