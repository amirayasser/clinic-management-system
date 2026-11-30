import { Check, Eye, X } from 'lucide-react'
import { Button } from "@/components/ui/button";

const ActionsBtns = ({ handleAccept, handleCancel, onView, item }) => {
  return (
    <div className='flex items-center justify-end gap-1'>
      {onView && (
        <Button
          variant="ghost"
          size="icon"
          className="size-8 text-muted-foreground hover:text-foreground"
          title="View"
          aria-label="View"
          onClick={() => onView(item)}
        >
          <Eye className="size-4" />
        </Button>
      )}
      {handleAccept && (
        <Button
          variant="ghost"
          size="icon"
          className="size-8 text-emerald-600 hover:bg-emerald-50 hover:text-emerald-700"
          title="Accept appointment"
          aria-label="Accept appointment"
          onClick={() => handleAccept(item.id)}
        >
          <Check className="size-4" strokeWidth={2.5} />
        </Button>
      )}
      {handleCancel && (
        <Button
          variant="ghost"
          size="icon"
          className="size-8 text-rose-600 hover:bg-rose-50 hover:text-rose-700"
          title="Cancel appointment"
          aria-label="Cancel appointment"
          onClick={() => handleCancel(item.id)}
        >
          <X className="size-4" strokeWidth={2.5} />
        </Button>
      )}
    </div>
  )
}

export default ActionsBtns
