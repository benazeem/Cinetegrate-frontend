import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm } from 'react-hook-form';
import { Eye, EyeOff } from 'lucide-react';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from '@/components/ui/field';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { signupSchema, type signupType } from '@/validation/auth.schema';
import { useRegisterMutation } from '@/services/authApi';
import { Link, useNavigate } from 'react-router';
import Image from '@/assets/Signup.png';

export function SignupForm({
  className,
  ...props
}: React.ComponentProps<'div'>) {
  const navigate = useNavigate();
  const [signup, { isLoading, error }] = useRegisterMutation();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const form = useForm<signupType>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      name: '',
      username: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
  });

  async function onSubmit(data: signupType) {
    try {
      await signup(data).unwrap();
      toast.success('Account created successfully');
      navigate('/login');
    } catch (err) {
      toast.error(
        'Signup failed. Please try again. \n ' +
          (err instanceof Error ? err.message : 'Unknown error')
      );
    }
  }

  return (
    <div className={cn('flex flex-col gap-6', className)} {...props}>
      {error && <FieldError>{(error as Error).message}</FieldError>}

      <Card className="overflow-hidden p-0">
        <CardContent className="grid p-0 md:grid-cols-2">
          <form onSubmit={form.handleSubmit(onSubmit)} className="p-6 md:p-8">
            <FieldGroup>
              <div className="flex flex-col items-center gap-2 text-center">
                <h1 className="text-2xl font-bold">Create your account</h1>
                <p className="text-muted-foreground text-sm">
                  Sign up to get started
                </p>
              </div>

              {/* Name */}
              <div className="w-full flex items-center justify-between">
                <Field className="w-1/2 mr-2">
                  <FieldLabel>Name</FieldLabel>
                  <Controller
                    name="name"
                    control={form.control}
                    render={({ field }) => <Input {...field} />}
                  />
                  <FieldError>{form.formState.errors.name?.message}</FieldError>
                </Field>

                {/* Username */}
                <Field className="w-1/2 ml-2">
                  <FieldLabel>Username</FieldLabel>
                  <Controller
                    name="username"
                    control={form.control}
                    render={({ field }) => <Input {...field} />}
                  />
                  <FieldError>
                    {form.formState.errors.username?.message}
                  </FieldError>
                </Field>
              </div>
              {/* Email */}
              <Field>
                <FieldLabel>Email</FieldLabel>
                <Controller
                  name="email"
                  control={form.control}
                  render={({ field }) => <Input {...field} type="email" />}
                />
                <FieldError>{form.formState.errors.email?.message}</FieldError>
              </Field>

              {/* Password */}
              <Field>
                <FieldLabel>Password</FieldLabel>
                <div className="relative">
                  <Controller
                    name="password"
                    control={form.control}
                    render={({ field }) => (
                      <Input
                        {...field}
                        type={showPassword ? 'text' : 'password'}
                      />
                    )}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((p) => !p)}
                    className="absolute right-3 top-1/2 -translate-y-1/2"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
                <FieldError>
                  {form.formState.errors.password?.message}
                </FieldError>
              </Field>

              {/* Confirm Password */}
              <Field>
                <FieldLabel>Confirm Password</FieldLabel>
                <div className="relative">
                  <Controller
                    name="confirmPassword"
                    control={form.control}
                    render={({ field }) => (
                      <Input
                        {...field}
                        type={showConfirmPassword ? 'text' : 'password'}
                      />
                    )}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword((p) => !p)}
                    className="absolute right-3 top-1/2 -translate-y-1/2"
                  >
                    {showConfirmPassword ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>
                </div>
                <FieldError>
                  {form.formState.errors.confirmPassword?.message}
                </FieldError>
              </Field>

              <Field>
                <Button type="submit" disabled={isLoading}>
                  Create Account
                </Button>
              </Field>

              <FieldSeparator>Or continue with</FieldSeparator>

              <FieldDescription className="text-center">
                Already have an account?{' '}
                <Link to="/login" className="underline underline-offset-4">
                  Sign in
                </Link>
              </FieldDescription>
            </FieldGroup>
          </form>

          <div className="bg-muted relative hidden md:block">
            <img
              src={Image}
              alt="Signup Banner"
              className="absolute inset-0 h-full w-full object-cover dark:brightness-[0.2] dark:grayscale"
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
