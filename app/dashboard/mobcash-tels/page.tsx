"use client"

import { useState } from "react"
import {
  useMobcashTels,
  useCreateMobcashTel,
  useUpdateMobcashTel,
  useDeleteMobcashTel,
  useMobcashTelsEnabled,
  type MobcashTel,
} from "@/hooks/useMobcashTels"
import { usePlatforms } from "@/hooks/usePlatforms"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { CopyButton } from "@/components/copy-button"
import { Loader2, Plus, Trash2 } from "lucide-react"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"

/** Téléphones Mobcash Cancel : un code par téléphone, lié à une app (1xBet, WinWin.bet…). */
export default function MobcashTelsPage() {
  const { data: enabled, isLoading: statusLoading } = useMobcashTelsEnabled()
  if (statusLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    )
  }
  if (!enabled) {
    return <div className="py-12 text-center text-muted-foreground">Téléphones Mobcash non activés sur ce serveur.</div>
  }
  return <MobcashTelsContent />
}

function MobcashTelsContent() {
  const { data: tels, isLoading } = useMobcashTels()
  const { data: platforms } = usePlatforms({})
  const createTel = useCreateMobcashTel()
  const updateTel = useUpdateMobcashTel()
  const deleteTel = useDeleteMobcashTel()

  const [app, setApp] = useState("")
  const [label, setLabel] = useState("")
  const [toDelete, setToDelete] = useState<MobcashTel | null>(null)

  const create = () => {
    if (!app) return
    createTel.mutate({ app, label: label.trim() }, { onSuccess: () => setLabel("") })
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="bg-gradient-to-r from-primary to-accent bg-clip-text text-3xl font-bold tracking-tight text-transparent">
          Téléphones Mobcash
        </h2>
        <p className="text-muted-foreground">
          Chaque téléphone Mobcash Cancel saisit son code après la connexion : il ne reçoit que les annulations de son app.
        </p>
      </div>

      <Card className="border border-border/50 shadow-sm">
        <CardHeader className="border-b border-border/50 bg-muted/30">
          <CardTitle className="text-lg font-semibold">Nouveau téléphone</CardTitle>
          <CardDescription className="text-sm">Le code à 6 caractères est créé automatiquement.</CardDescription>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
            <div className="flex-1 space-y-2">
              <Label>App</Label>
              <Select value={app} onValueChange={setApp}>
                <SelectTrigger>
                  <SelectValue placeholder="Choisir l'app" />
                </SelectTrigger>
                <SelectContent>
                  {(platforms ?? []).map((p) => (
                    <SelectItem key={p.id} value={p.id}>
                      {p.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex-1 space-y-2">
              <Label htmlFor="tel-label">Nom (facultatif)</Label>
              <Input
                id="tel-label"
                placeholder="ex. Tel caisse 1"
                value={label}
                onChange={(e) => setLabel(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && create()}
              />
            </div>
            <Button onClick={create} disabled={!app || createTel.isPending}>
              {createTel.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4" />}
              Créer
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card className="border border-border/50 shadow-sm">
        <CardHeader className="border-b border-border/50 bg-muted/30">
          <CardTitle className="text-lg font-semibold">Téléphones</CardTitle>
          <CardDescription className="mt-1 text-sm">Total : {tels?.length ?? 0}</CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          {isLoading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
            </div>
          ) : !tels?.length ? (
            <div className="py-12 text-center text-muted-foreground">Aucun téléphone</div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Code</TableHead>
                  <TableHead>App</TableHead>
                  <TableHead>Nom</TableHead>
                  <TableHead>Vu la dernière fois</TableHead>
                  <TableHead>Appareil</TableHead>
                  <TableHead>Actif</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {tels.map((t) => (
                  <TableRow key={t.id}>
                    <TableCell>
                      <div className="flex items-center gap-2 font-mono text-base font-semibold tracking-widest">
                        {t.code}
                        <CopyButton value={t.code} />
                      </div>
                    </TableCell>
                    <TableCell>{t.app_name}</TableCell>
                    <TableCell>{t.label || "—"}</TableCell>
                    <TableCell className="text-sm">
                      {t.last_seen_at ? new Date(t.last_seen_at).toLocaleString() : "Jamais"}
                    </TableCell>
                    <TableCell className="text-xs text-muted-foreground">
                      {[t.device_info, t.app_version && `v${t.app_version}`].filter(Boolean).join(" · ") || "—"}
                    </TableCell>
                    <TableCell>
                      <Switch
                        checked={t.is_active}
                        onCheckedChange={(v) => updateTel.mutate({ id: t.id, data: { is_active: v } })}
                      />
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="icon" onClick={() => setToDelete(t)}>
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      <AlertDialog open={!!toDelete} onOpenChange={(o) => !o && setToDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Supprimer le téléphone {toDelete?.code} ?</AlertDialogTitle>
            <AlertDialogDescription>
              Ce téléphone ne recevra plus d&apos;annulations ({toDelete?.app_name}). L&apos;app lui redemandera un code.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Annuler</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => toDelete && deleteTel.mutate(toDelete.id, { onSuccess: () => setToDelete(null) })}
            >
              Supprimer
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
