---
title: "Some Discrete AI Methods"
tags: [uni, ai]
lang: en
---

## vocabulary

syntax: deals with whether the form is valid

semantics: deals with when the *formulated* form would be true.

Atom: e.g. $P$

Literal: Atom with its negative form.

Term: a conjunction of literals, $$\underbrace{P\land\neg Q\land R}_{\text{Term}}$$ or $$\underbrace{(P\land Q)}_{\text{Term 1}}\lor\underbrace{(R\land S)}_{\text{Term 2}}$$

Clause: a disjunction of literals: $$\underbrace{P\lor\neg Q\lor R}_{\text{Clause}}$$ or $$\underbrace{(P\lor Q)}_{\text{Clause 1}}\land\underbrace{(R\lor S)}_{\text{Clause 2}}$$

formula: a generic term that means any logical form

Set notation for convention: CNF as set of clauses.

And this means: 

$\lbrace\lbrace P,Q\rbrace\rbrace$, one clause, meaning $P\lor Q$

$\lbrace\lbrace P\rbrace,\lbrace Q\rbrace\rbrace$, two clauses, meaning $P\land Q$

$\lbrace\lbrace P,\neg P\rbrace\rbrace$, one clause, meaning $P\lor\neg P$

$\lbrace\lbrace P\rbrace,\lbrace\neg P\rbrace\rbrace$, two clauses, meaning $P\land\neg P$
## NNF, CNF, DNF
NF: normal form

N, C, D: Negation, Conjunctive, Disjunctive

NNF: Negation Normal Form

CNF: Conjunctive Normal Form

DNF: Disjunctive Normal Form

To be CNF or DNF, one formula must first be in NNF.
First check whether it is NNF, then check, if outside conjunctive inside disjunctive, then in CNF; otherwise in NNF.

Examples of CNF: $$\underbrace{(P\lor Q)}_{\text{Clause 1}}\land\underbrace{(R\lor S)}_{\text{Clause 2}}$$

Examples of DNF: $$\underbrace{(P\land Q)}_{\text{Term 1}}\lor\underbrace{(R\land S)}_{\text{Term 2}}$$

C or D prescribes what connects the clause/terms, instead of the literal connectives.

## some relations or notions

### empty CNF?
$\lbrace\lbrace\rbrace\rbrace$: This is called an CNF with an empty clause. 

One clause which is empty in CNF. Is it satisfiable? This formula looks like $\Big\lbrace\lbrace\rbrace\Big\rbrace$, so $\Big\lbrace \varnothing \Big\rbrace$ The only clause here is $\varnothing$. So this is an empty *clause*. By definition of clause, this is therefore an empty *disjunction*, whose truth value is always 0.


By the definition of satisfiability we need $\exists v:\bar v(F)=1$ where $F$ is the formula. We cannot find such a $v$, so this formula is unsatisfiable. So $$\underbrace{\Big\{\underbrace{\varnothing}_{\text{Empty clause}}\Big\}}_{\text{CNF formula}}$$


$\lbrace\rbrace$: This is called an empty CNF.

We have one pair of braces here, by definition there are no clauses at all. There exists no clause that could be false and therefore this is a tautology.

### $\bigvee\varnothing$ or $\bigwedge\varnothing$ ?

The $\bigvee$ big notations work exactly like math $\sum$ or $\prod$, meaning operating over all the operands. 

$\bigvee\varnothing$ or $\bigwedge\varnothing$  are read the disjunction/conjunction of the empty set’, or simply `empty disjunction/conjunction’.

Now, these two formulas are understood as outputting the an `neutral value’, or 'identity element' without any element joining the operation actively. This is made so to ensure algebraic consistency for empty cases. So $\bigvee\varnothing$ should always produce 0, because without element joining its operation, it should produce consistent results which cannot be 1 because in that case, result cannot be changed; and therefore it must be only 0. 

By contrast, $\bigwedge\varnothing$ must be 1 because a single 0 could change the result to 0.

So prescriptively we have $\bigvee\varnothing = \bot$ and $\bigwedge\varnothing = \top$.

Note that $\bot$ simply means truth value = 0; $\top$ means truth value = 1. They are logical constants. They are formulas themselves, denoting that its truth value  is independent of truth assignments and is always 0 or 1. Formally, 
$$P\lor\neg P\equiv\top$$

$$P\land\neg P\equiv\bot$$

Or $$\forall v:\quad\bar v(\top)=1,\qquad\bar v(\bot)=0$$


## logic

### $\vdash$ and $\models$

$\vdash$ is syntactic entailment

$\models$ is semantic entailment

### $v\models F$?

$v$ is a given set of truth assignment.

$v\models F$ means this given set of truth assignment $v$ would satisfy $F$, formally $$\bar v(F)=1$$

However, if we wish to express such a truth assignment exist or always exist (for all), i.e. add *modality*, we would need:

$$\exists v:\quad v\models F$$

Or 

$$\forall v:v\models F$$

Meaning there exists an $v$ or for all $v$ *such that* $v$ satisfy $F$.

We read $:$ to be 'such that'.



### premise & conclusion

We can also put $\Gamma$ in place of $v$ which would give $$\Gamma\models F$$. Or 


$$\underbrace{\Gamma}_{\text{Premises}} \models \underbrace{F}_{\text{Conclusion}}$$ where $\Gamma$ is a *set* of formulas and $F$ is one formula.

$\Gamma$ is a set notation. It can mean one formula or more than one formulas. In this case, we usually call such a set of formulas 'premise', i.e. the function it plays here. 

An example:
$$\underbrace{P\rightarrow Q}_{\text{Premise 1}}$$

$$\underbrace{P}_{\text{Premise 2}}$$

$$\therefore\underbrace{Q}_{\text{Conclusion}}$$

When premises are put into one set $\Gamma$:

$$\Gamma=\{P\rightarrow Q,\ P\}$$

That is to say: $\Gamma\models Q$.


 
## WMC
 

 Let’s look at 
 
 $$\mathrm{WMC}(F)=\sum_{v\models F}w(v)$$ or $$\mathrm{WMC}(F)=\sum_{v\,:\,\bar v(F)=1}w(v)$$. 
 
 WMC means Weighted Model Count.
 
 Now we know what it means to be $v\models F $ in this formula, don’t we?
 

 
 
 


### (un)satisfiability, tautology

There are a couple of interesting things to know when we talk about discreet methods in AI, not least with those related with 'logic'. 

Relationship-wise, we have 'satisfiability', 'tautology', and 'unsatisfiability'.

Given a truth-evaluable statement $F$, 

- for it to be 'satisfiable', we need $\exists v:\bar v(F)=1$
- for it to be a tautology, we need $\forall v:\bar v(F)=1$
- for it to be 'unsatisfiable', we need $\forall v:\bar v(F)=0$

'A clause is valid only if it contains a literal and its negation.' I was originally baffled by this because there could be many cases where a clause could be valid, why it must be one statement with its literal and negation? Then I realized, this is indeed, the only case where a clause would be valid in itself, either syntactically or semantically since given 

$$P_1\lor P_2$$

and we could name this clause $C$, and we would assign values as

$$v(P_1)=1,\qquad v(P_2)=1$$

which would render $P_1\lor P_2$ true at this given truth condition (valuation), but one exception would be sufficient tell that that this clause is not valid and can never be valid: 

$$v(P_1)=0,\qquad v(P_2)=0$$

In order to be less sloppy, validity, satisfiability or tautology are all inherently **semantically** defined because we're still talking about all the possible assigned worlds to this truth evaluable statement $C = P_1\lor P_2$. It is simply that we happened to have *syntactical* hints to judge directly if a clause is valid or satisfiable or unsatisfiable. 

