"use client";

import {
  AlertCircle,
  ArrowRight,
  Check,
  ChevronDown,
  Download,
  Info,
  Mail,
  Search,
  Settings,
  Trash2,
} from "lucide-react";

import {
  Button,
  Input,
  Textarea,
  Select,
  Checkbox,
  Switch,
  FormField,
  useTypography,
  type TypographyProps,
} from "@splenddev/kreativ-ui";

export default function Page() {
  const headingStyles = useTypography("heading");
  const bodyStyles = useTypography("body");

  return (
    <main className="min-h-screen bg-gray-50 px-6 py-10 text-gray-950 dark:bg-gray-950 dark:text-white">
      <div className="mx-auto max-w-6xl space-y-16">
        {/* Header */}
        <header>
          <h1 style={headingStyles} className="mb-2">
            Kreativ UI
          </h1>
          <p style={bodyStyles} className="text-gray-600 dark:text-gray-400">
            Component playground and development sandbox.
          </p>
        </header>

        {/* =====================================================
            INPUT
        ====================================================== */}

        <section className="space-y-6">
          <SectionTitle
            title="Input"
            description="Flexible text input composed with FormField."
          />

          <div className="grid gap-6 md:grid-cols-2">
            <FormField>
              <FormField.Label>Name</FormField.Label>
              <Input placeholder="Enter your name" />
            </FormField>

            <FormField>
              <FormField.Label>Email</FormField.Label>
              <Input type="email" placeholder="you@example.com" />
            </FormField>

            <FormField>
              <FormField.Label>Search</FormField.Label>
              <Input placeholder="Search..." startIcon={<Search />} />
            </FormField>

            <FormField>
              <FormField.Label>Website</FormField.Label>
              <Input
                placeholder="https://example.com"
                endIcon={<ArrowRight />}
              />
            </FormField>

            <FormField>
              <FormField.Label>Username</FormField.Label>
              <FormField.Description>
                Choose a unique username.
              </FormField.Description>
              <Input placeholder="@username" />
            </FormField>

            <FormField>
              <FormField.Label>Disabled</FormField.Label>
              <Input placeholder="Disabled input" disabled />
            </FormField>

            <FormField>
              <FormField.Label>Error</FormField.Label>
              <Input placeholder="Invalid value" />
              <FormField.Message>Please enter a valid value.</FormField.Message>
            </FormField>

            <FormField>
              <FormField.Label>Success</FormField.Label>
              <Input placeholder="Valid value" />
              <FormField.Message>Looks good!</FormField.Message>
            </FormField>
          </div>

          {/* Input sizes */}
          <div className="flex flex-wrap items-end gap-4">
            <FormField>
              <FormField.Label>Extra Small</FormField.Label>
              <Input size="xs" placeholder="Extra small" />
            </FormField>
            <FormField>
              <FormField.Label>Small</FormField.Label>
              <Input size="sm" placeholder="Small" />
            </FormField>
            <FormField>
              <FormField.Label>Medium</FormField.Label>
              <Input size="md" placeholder="Medium" />
            </FormField>
            <FormField>
              <FormField.Label>Large</FormField.Label>
              <Input size="lg" placeholder="Large" />
            </FormField>
          </div>
        </section>

        {/* =====================================================
            TEXTAREA
        ====================================================== */}

        <section className="space-y-6">
          <SectionTitle
            title="Textarea"
            description="Multiline text input composed with FormField."
          />

          <div className="grid gap-6 md:grid-cols-2">
            <FormField>
              <FormField.Label>Message</FormField.Label>
              <Textarea placeholder="Write your message..." />
            </FormField>

            <FormField>
              <FormField.Label>Description</FormField.Label>
              <FormField.Description>
                Tell us a little about yourself.
              </FormField.Description>
              <Textarea placeholder="About you..." />
            </FormField>

            <FormField>
              <FormField.Label>Comments</FormField.Label>
              <Textarea placeholder="Leave a comment..." />
            </FormField>

            <FormField>
              <FormField.Label>Disabled</FormField.Label>
              <Textarea disabled placeholder="You cannot edit this." />
            </FormField>

            <FormField>
              <FormField.Label>Error</FormField.Label>
              <Textarea placeholder="Enter something..." />
              <FormField.Message>This field is required.</FormField.Message>
            </FormField>

            <FormField>
              <FormField.Label>Success</FormField.Label>
              <Textarea placeholder="Enter something..." />
              <FormField.Message>Your response looks good.</FormField.Message>
            </FormField>
          </div>
        </section>

        {/* =====================================================
            SELECT – COMPOUND STRUCTURE
        ====================================================== */}

        <section className="space-y-6">
          <SectionTitle
            title="Select"
            description="A theme-aware selection control composed with FormField."
          />

          <div className="grid gap-6 md:grid-cols-2">
            {/* Basic */}
            <FormField>
              <FormField.Label>Country</FormField.Label>
              <Select placeholder="Select a country">
                <Select.Trigger>
                  <Select.Value />
                </Select.Trigger>
                <Select.Content>
                  <Select.Item value="ng">Nigeria</Select.Item>
                  <Select.Item value="us">United States</Select.Item>
                  <Select.Item value="uk">United Kingdom</Select.Item>
                  <Select.Item value="ca">Canada</Select.Item>
                </Select.Content>
              </Select>
            </FormField>

            {/* With description */}
            <FormField>
              <FormField.Label>Department</FormField.Label>
              <FormField.Description>
                Select the department you belong to.
              </FormField.Description>
              <Select placeholder="Choose department">
                <Select.Trigger>
                  <Select.Value />
                </Select.Trigger>
                <Select.Content>
                  <Select.Item value="biochemistry">Biochemistry</Select.Item>
                  <Select.Item value="computer-science">
                    Computer Science
                  </Select.Item>
                  <Select.Item value="engineering">Engineering</Select.Item>
                  <Select.Item value="medicine">Medicine</Select.Item>
                </Select.Content>
              </Select>
            </FormField>

            {/* Disabled */}
            <FormField>
              <FormField.Label>Disabled</FormField.Label>
              <Select disabled placeholder="Select an option">
                <Select.Trigger>
                  <Select.Value />
                </Select.Trigger>
                <Select.Content>
                  <Select.Item value="a">Option A</Select.Item>
                  <Select.Item value="b">Option B</Select.Item>
                </Select.Content>
              </Select>
            </FormField>

            {/* Error */}
            <FormField>
              <FormField.Label>Role</FormField.Label>
              <Select placeholder="Select your role" error>
                <Select.Trigger>
                  <Select.Value />
                </Select.Trigger>
                <Select.Content>
                  <Select.Item value="student">Student</Select.Item>
                  <Select.Item value="developer">Developer</Select.Item>
                  <Select.Item value="researcher">Researcher</Select.Item>
                </Select.Content>
              </Select>
              <FormField.Message>Please select a role.</FormField.Message>
            </FormField>

            {/* Success */}
            <FormField>
              <FormField.Label>Country</FormField.Label>
              <Select defaultValue="ng" success>
                <Select.Trigger>
                  <Select.Value />
                </Select.Trigger>
                <Select.Content>
                  <Select.Item value="ng">Nigeria</Select.Item>
                  <Select.Item value="gh">Ghana</Select.Item>
                  <Select.Item value="ke">Kenya</Select.Item>
                </Select.Content>
              </Select>
              <FormField.Message>
                Country selected successfully.
              </FormField.Message>
            </FormField>

            {/* Long options with groups */}
            <FormField>
              <FormField.Label>University</FormField.Label>
              <Select placeholder="Select university">
                <Select.Trigger>
                  <Select.Value />
                </Select.Trigger>
                <Select.Content>
                  <Select.Group>
                    <Select.Label>Nigeria</Select.Label>
                    <Select.Item value="ui">University of Ibadan</Select.Item>
                    <Select.Item value="unilag">
                      University of Lagos
                    </Select.Item>
                    <Select.Item value="unn">
                      University of Nigeria, Nsukka
                    </Select.Item>
                    <Select.Item value="oau">
                      Obafemi Awolowo University
                    </Select.Item>
                    <Select.Item value="abu">
                      Ahmadu Bello University
                    </Select.Item>
                  </Select.Group>
                </Select.Content>
              </Select>
            </FormField>
          </div>

          {/* Sizes */}
          <div className="grid gap-6 md:grid-cols-4">
            <FormField>
              <FormField.Label>Small</FormField.Label>
              <Select size="sm" placeholder="SM">
                <Select.Trigger>
                  <Select.Value />
                </Select.Trigger>
                <Select.Content>
                  <Select.Item value="option">Option</Select.Item>
                </Select.Content>
              </Select>
            </FormField>

            <FormField>
              <FormField.Label>Medium</FormField.Label>
              <Select size="md" placeholder="MD">
                <Select.Trigger>
                  <Select.Value />
                </Select.Trigger>
                <Select.Content>
                  <Select.Item value="option">Option</Select.Item>
                </Select.Content>
              </Select>
            </FormField>

            <FormField>
              <FormField.Label>Large</FormField.Label>
              <Select size="lg" placeholder="LG">
                <Select.Trigger>
                  <Select.Value />
                </Select.Trigger>
                <Select.Content>
                  <Select.Item value="option">Option</Select.Item>
                </Select.Content>
              </Select>
            </FormField>
          </div>
        </section>

        {/* =====================================================
            BUTTON
        ====================================================== */}

        <section className="space-y-6">
          <SectionTitle
            title="Button"
            description="Actions with variants, sizes, icons and loading states."
          />

          <div className="flex flex-wrap gap-3">
            <Button>Default</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="soft">Soft</Button>
            <Button color="destructive">Delete</Button>
            <Button color="success">Success</Button>
            <Button variant="link">Learn more</Button>
          </div>

          <div className="flex flex-wrap gap-3">
            <Button leftIcon={<Search />}>Search</Button>
            <Button rightIcon={<ArrowRight />}>Continue</Button>
            <Button leftIcon={<Download />} rightIcon={<ArrowRight />}>
              Download
            </Button>
            <Button iconOnly aria-label="Settings">
              <Settings />
            </Button>
            <Button iconOnly color="destructive" aria-label="Delete">
              <Trash2 />
            </Button>
          </div>

          <div className="flex flex-wrap gap-3">
            <Button isLoading>Saving...</Button>
            <Button disabled>Disabled</Button>
          </div>

          <div className="flex flex-wrap gap-3">
            <Button typography="body">Body</Button>
            <Button typography="bodySmall">Body Small</Button>
            <Button typography="headingSmall">Heading Small</Button>
            <Button typography="caption">Caption</Button>
          </div>
        </section>

        {/* =====================================================
            TYPOGRAPHY – DEMONSTRATING THE SYSTEM
        ====================================================== */}

        <section className="space-y-6">
          <SectionTitle
            title="Typography"
            description="Theme‑aware typography presets – use the `typography` prop on components or the `useTypography` hook in your own elements."
          />

          <div className="space-y-3 rounded-xl border border-gray-200 p-6 dark:border-gray-800">
            <CustomText typography="heading">This is a heading</CustomText>
            <CustomText typography="body">
              This is body text using the `useTypography` hook.
            </CustomText>
            <CustomText typography="bodySmall">
              This is small body text.
            </CustomText>
            <CustomText typography="caption">This is a caption.</CustomText>
          </div>

          <div className="space-y-2">
            <CustomCard
              title="Card Title"
              description="This card uses custom typography styles via the `typography` prop."
              typography="body"
            />
          </div>
        </section>

        {/* =====================================================
            COMBINED FORM – ALL COMPOUND
        ====================================================== */}

        <section className="space-y-6 pb-20">
          <SectionTitle
            title="Combined Form"
            description="Example of several components working together."
          />

          <div className="max-w-xl space-y-6 rounded-2xl border border-border bg-surface p-6">
            <FormField>
              <FormField.Label>Full name</FormField.Label>
              <Input placeholder="John Doe" />
            </FormField>

            <FormField>
              <FormField.Label>Email</FormField.Label>
              <Input
                type="email"
                placeholder="john@example.com"
                startIcon={<Mail size={16} />}
              />
            </FormField>

            <FormField>
              <FormField.Label>Department</FormField.Label>
              <Select placeholder="Select department">
                <Select.Trigger>
                  <Select.Value />
                </Select.Trigger>
                <Select.Content>
                  <Select.Item value="biochemistry">Biochemistry</Select.Item>
                  <Select.Item value="computer-science">
                    Computer Science
                  </Select.Item>
                </Select.Content>
              </Select>
            </FormField>

            <FormField>
              <FormField.Label>Message</FormField.Label>
              <FormField.Control>
                <Textarea placeholder="Write your message..." />
              </FormField.Control>
            </FormField>

            <Checkbox label="I agree to the terms and conditions" />

            <Button fullWidth rightIcon={<ArrowRight />}>
              Submit
            </Button>
          </div>
        </section>
      </div>
    </main>
  );
}

// ============================================================
// Helper components
// ============================================================

function SectionTitle({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  const headingStyles = useTypography("headingSmall");
  const bodyStyles = useTypography("body");

  return (
    <div>
      <h2 style={headingStyles}>{title}</h2>
      <p style={bodyStyles} className="mt-1 text-gray-600 dark:text-gray-400">
        {description}
      </p>
    </div>
  );
}

function CustomText({
  typography = "body",
  children,
}: TypographyProps & { children: React.ReactNode }) {
  const styles = useTypography(typography);
  return <p style={styles}>{children}</p>;
}

function CustomCard({
  title,
  description,
  typography = "body",
}: {
  title: string;
  description: string;
  typography?: string;
}) {
  const bodyStyles = useTypography(typography);
  const headingStyles = useTypography("headingSmall");

  return (
    <div className="rounded-lg border border-gray-200 p-4 dark:border-gray-700">
      <h3 style={headingStyles}>{title}</h3>
      <p style={bodyStyles} className="mt-1 text-gray-600 dark:text-gray-400">
        {description}
      </p>
    </div>
  );
}
