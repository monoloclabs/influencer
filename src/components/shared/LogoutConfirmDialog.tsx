import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

export function LogoutConfirmDialog({
  open,
  onOpenChange,
  onConfirm,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void;
}) {
  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent className="w-[calc(100%-2rem)] max-w-sm rounded-3xl border-0 p-6">
        <AlertDialogHeader>
          <AlertDialogTitle className="text-xl font-extrabold">Log out?</AlertDialogTitle>
          <AlertDialogDescription className="text-sm leading-relaxed">
            You can come back any time to continue your work.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter className="flex-row gap-3 sm:justify-end sm:space-x-0">
          <AlertDialogCancel className="mt-0 h-12 flex-1 rounded-full border-0 bg-muted text-foreground hover:bg-muted/80">
            Cancel
          </AlertDialogCancel>
          <AlertDialogAction onClick={onConfirm} className="h-12 flex-[1.6] rounded-full bg-destructive text-destructive-foreground hover:bg-destructive/90">
            Log out
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}