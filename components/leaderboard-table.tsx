"use client"

import { motion } from "framer-motion"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import type { LeaderRow } from "@/lib/api"

interface LeaderboardTableProps {
  leaders: LeaderRow[]
  startRank: number
}

export function LeaderboardTable({ leaders, startRank }: LeaderboardTableProps) {
  if (leaders.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">No additional entries yet</p>
      </div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
      className="bg-card/50 backdrop-blur-sm border border-primary/20 rounded-lg overflow-hidden"
    >
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="border-primary/20 hover:bg-transparent">
              <TableHead className="text-primary font-bold">Rank</TableHead>
              <TableHead className="text-primary font-bold">Username</TableHead>
              <TableHead className="text-primary font-bold text-right">Wagered</TableHead>
              <TableHead className="text-primary font-bold text-right">Weighted</TableHead>
              <TableHead className="text-primary font-bold text-right">Date</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {leaders.map((leader, idx) => (
              <TableRow key={idx} className="border-primary/10 hover:bg-primary/5 transition-colors">
                <TableCell className="font-bold text-foreground">#{startRank + idx}</TableCell>
                <TableCell className="font-medium text-foreground">{leader.username}</TableCell>
                <TableCell className="text-right text-primary font-semibold">
                  ${leader.wagered.toLocaleString()}
                </TableCell>
                <TableCell className="text-right text-muted-foreground">
                  ${leader.weightedWager.toLocaleString()}
                </TableCell>
                <TableCell className="text-right text-muted-foreground text-sm">
                  {new Date(leader.date).toLocaleDateString()}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </motion.div>
  )
}
