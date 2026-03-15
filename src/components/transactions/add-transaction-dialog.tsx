"use client"
import { useState, useTransition, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { getCategorySuggestion } from "@/lib/actions"
import { Wand2, Loader2, Plus, Sparkles } from "lucide-react"
import { Badge } from "../ui/badge"
import type { Category } from "@/lib/types"
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "../ui/form"
import { RadioGroup, RadioGroupItem } from "../ui/radio-group"
import { useToast } from "@/hooks/use-toast"

const transactionSchema = z.object({
    description: z.string().min(3, "Description must be at least 3 characters"),
    amount: z.coerce.number().positive("Amount must be a positive number"),
    date: z.string().min(1, "Date is required"),
    categoryId: z.string().min(1, "Category is required"),
    type: z.enum(["expense", "income"]),
})

type TransactionFormData = z.infer<typeof transactionSchema>

export function AddTransactionDialog({ categories }: { categories: Category[] }) {
    const [open, setOpen] = useState(false)
    const [suggestion, setSuggestion] = useState<string | null>(null)
    const [isSuggesting, startSuggestionTransition] = useTransition()
    const { toast } = useToast()

    const form = useForm<TransactionFormData>({
        resolver: zodResolver(transactionSchema),
        defaultValues: {
            description: "",
            amount: undefined,
            date: new Date().toISOString().split("T")[0],
            categoryId: "",
            type: "expense",
        }
    })

    const description = form.watch("description")

    useEffect(() => {
        if (description.length > 2) {
            const timer = setTimeout(() => {
                handleSuggestion();
            }, 500); // Debounce
            return () => clearTimeout(timer);
        }
    }, [description]);


    const handleSuggestion = () => {
        if (!description) return;
        startSuggestionTransition(async () => {
            const result = await getCategorySuggestion(description);
            if (result.suggestedCategory) {
                setSuggestion(result.suggestedCategory)
            } else {
                setSuggestion(null)
            }
        });
    }

    const applySuggestion = () => {
        if(suggestion) {
            form.setValue("categoryId", suggestion)
            setSuggestion(null)
        }
    }

    const onSubmit = (data: TransactionFormData) => {
        console.log("New transaction:", data)
        toast({
          title: "Transaction added",
          description: `${data.description} for $${data.amount} has been added.`,
        })
        form.reset()
        setOpen(false)
    }

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button>
                    <Plus className="-ml-1 mr-2 h-4 w-4" />
                    Add Transaction
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[480px]">
                <DialogHeader>
                    <DialogTitle>Add Transaction</DialogTitle>
                    <DialogDescription>
                        Enter the details of your new transaction. Use the magic wand for an AI category suggestion.
                    </DialogDescription>
                </DialogHeader>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-4 py-4">
                        <FormField
                            control={form.control}
                            name="type"
                            render={({ field }) => (
                                <FormItem className="flex justify-center">
                                    <FormControl>
                                        <RadioGroup
                                            onValueChange={field.onChange}
                                            defaultValue={field.value}
                                            className="grid grid-cols-2 gap-4"
                                        >
                                            <FormItem>
                                                <FormControl>
                                                    <RadioGroupItem value="expense" id="expense" className="sr-only" />
                                                </FormControl>
                                                <Label htmlFor="expense" className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground [&:has([data-state=checked])]:border-primary">
                                                    Expense
                                                </Label>
                                            </FormItem>
                                            <FormItem>
                                                <FormControl>
                                                    <RadioGroupItem value="income" id="income" className="sr-only" />
                                                </FormControl>
                                                <Label htmlFor="income" className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground [&:has([data-state=checked])]:border-primary">
                                                    Income
                                                </Label>
                                            </FormItem>
                                        </RadioGroup>
                                    </FormControl>
                                </FormItem>
                            )}
                        />

                        <FormField control={form.control} name="description" render={({ field }) => (
                            <FormItem>
                                <FormLabel>Description</FormLabel>
                                <FormControl>
                                    <Input placeholder="e.g., Coffee with friends" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}/>
                        
                        <FormField control={form.control} name="categoryId" render={({ field }) => (
                            <FormItem>
                                <FormLabel>Category</FormLabel>
                                <div className="relative">
                                  <FormControl>
                                    <Select onValueChange={field.onChange} value={field.value}>
                                        <SelectTrigger>
                                            <SelectValue placeholder="Select a category" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {categories.map(c => <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>)}
                                        </SelectContent>
                                    </Select>
                                  </FormControl>
                                  {isSuggesting && <Loader2 className="absolute right-2 top-2 h-5 w-5 animate-spin text-muted-foreground" />}
                                </div>
                                 {suggestion && (
                                    <FormDescription>
                                        AI Suggestion: <Badge variant="outline" className="cursor-pointer hover:bg-accent" onClick={applySuggestion}><Sparkles className="mr-1 h-3 w-3 text-primary" />{categories.find(c => c.id === suggestion)?.name}</Badge>
                                    </FormDescription>
                                )}
                                <FormMessage />
                            </FormItem>
                        )}/>

                        <div className="grid grid-cols-2 gap-4">
                           <FormField control={form.control} name="amount" render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Amount</FormLabel>
                                    <FormControl><Input type="number" step="0.01" placeholder="0.00" {...field} /></FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}/>
                            <FormField control={form.control} name="date" render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Date</FormLabel>
                                    <FormControl><Input type="date" {...field} /></FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}/>
                        </div>
                        
                        <DialogFooter>
                            <Button type="submit">Save Transaction</Button>
                        </DialogFooter>
                    </form>
                </Form>
            </DialogContent>
        </Dialog>
    )
}
