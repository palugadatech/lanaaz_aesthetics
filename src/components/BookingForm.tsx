"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { format } from "date-fns";
import { CalendarIcon, Send } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";

const formSchema = z.object({
  nama: z.string().min(2, { message: "Nama harus diisi." }),
  instagram: z.string().min(1, { message: "Username Instagram harus diisi." }),
  folls: z.string().optional(),
  noHp: z.string().min(10, { message: "Nomor HP tidak valid." }),
  treatment: z.string().min(1, { message: "Pilih jenis treatment." }),
  tanggal: z.any().refine((val) => val instanceof Date, {
    message: "Pilih tanggal janji temu.",
  }),
});

const BookingForm = () => {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      nama: "",
      instagram: "",
      folls: "",
      noHp: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    const formattedDate = format(values.tanggal, "PPP");
    const message = `Hi , aku mau appointment / Konsul ..
Nama : ${values.nama}
Instagram : ${values.instagram}
Folls : ${values.folls || "-"}
No hp : ${values.noHp}
Jenis Treatment : ${values.treatment}
Tanggal : ${formattedDate}`;

    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/6285159194417?text=${encodedMessage}`, "_blank");
  }

  return (
    <section id="booking" className="py-20 bg-white">
      <div className="container mx-auto px-4 max-w-2xl">
        <div className="text-center mb-12 space-y-4">
          <h2 className="text-sm uppercase tracking-[0.3em] text-[#d4af37] font-semibold">Appointment</h2>
          <h3 className="text-3xl md:text-4xl font-serif text-[#2c2c2c]">Reservasi Perawatan</h3>
          <p className="text-gray-500">Isi formulir di bawah ini untuk membuat janji temu via WhatsApp.</p>
        </div>

        <div className="bg-[#fdfcfb] p-8 rounded-3xl shadow-xl border border-[#d4af37]/10">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="nama"
                  render={({ field }: { field: any }) => (
                    <FormItem>
                      <FormLabel>Nama Lengkap</FormLabel>
                      <FormControl>
                        <Input placeholder="Masukkan nama Anda" {...field} className="rounded-xl border-gray-200" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="noHp"
                  render={({ field }: { field: any }) => (
                    <FormItem>
                      <FormLabel>Nomor WhatsApp</FormLabel>
                      <FormControl>
                        <Input placeholder="0812..." {...field} className="rounded-xl border-gray-200" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="instagram"
                  render={({ field }: { field: any }) => (
                    <FormItem>
                      <FormLabel>Instagram</FormLabel>
                      <FormControl>
                        <Input placeholder="@username" {...field} className="rounded-xl border-gray-200" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="folls"
                  render={({ field }: { field: any }) => (
                    <FormItem>
                      <FormLabel>Followers (Opsional)</FormLabel>
                      <FormControl>
                        <Input type="number" placeholder="Jumlah followers" {...field} className="rounded-xl border-gray-200" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="treatment"
                render={({ field }: { field: any }) => (
                  <FormItem>
                    <FormLabel>Jenis Treatment</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger className="rounded-xl border-gray-200">
                          <SelectValue placeholder="Pilih perawatan yang diinginkan" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="Facial Luxury">Facial Luxury</SelectItem>
                        <SelectItem value="Perfect Nose">Perfect Nose</SelectItem>
                        <SelectItem value="Filler Dagu">Filler Dagu</SelectItem>
                        <SelectItem value="PRP Acne">PRP Acne</SelectItem>
                        <SelectItem value="Botox Rahang">Botox Rahang</SelectItem>
                        <SelectItem value="Fat Burner">Fat Burner</SelectItem>
                        <SelectItem value="RF Under Eye">RF Under Eye</SelectItem>
                        <SelectItem value="Konsultasi Lainnya">Konsultasi Lainnya</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="tanggal"
                render={({ field }: { field: any }) => (
                  <FormItem className="flex flex-col">
                    <FormLabel>Pilih Tanggal</FormLabel>
                    <Popover>
                      <PopoverTrigger asChild>
                        <FormControl>
                          <Button
                            variant={"outline"}
                            className={cn(
                              "w-full pl-3 text-left font-normal rounded-xl border-gray-200 h-12",
                              !field.value && "text-muted-foreground"
                            )}
                          >
                            {field.value ? (
                              format(field.value, "PPP")
                            ) : (
                              <span>Pilih tanggal</span>
                            )}
                            <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                          </Button>
                        </FormControl>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={field.value}
                          onSelect={field.onChange}
                          disabled={(date: Date) =>
                            date < new Date() || date.getDay() === 1 // Senin tutup
                          }
                        />
                      </PopoverContent>
                    </Popover>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button 
                type="submit" 
                className="w-full bg-[#d4af37] hover:bg-[#b8962e] text-white py-6 rounded-xl text-lg flex gap-2 items-center justify-center transition-all shadow-md hover:shadow-lg"
              >
                <Send className="w-5 h-5" />
                Kirim ke WhatsApp
              </Button>
            </form>
          </Form>
        </div>
      </div>
    </section>
  );
};

export default BookingForm;
